import os
from typing import Dict, Any, Optional
from groq import Groq
from twilio.rest import Client
from dotenv import load_dotenv

load_dotenv()

# Initialize Groq client
api_key = os.getenv("GROQ_API_KEY")
groq_client = Groq(api_key=api_key) if api_key else None

# Initialize Twilio client
account_sid = os.getenv("TWILIO_ACCOUNT_SID")
auth_token = os.getenv("TWILIO_AUTH_TOKEN")
twilio_client = Client(account_sid, auth_token) if account_sid and auth_token else None
TWILIO_PHONE_NUMBER = os.getenv("TWILIO_PHONE_NUMBER")
TWILIO_SENDER_ID = os.getenv("TWILIO_SENDER_ID") # e.g. "BudgetStr"

# Business Details
STORE_HOURS = "Saturday and Sunday: 12pm to 9pm, Monday to Friday: 12pm to 8pm"
STORE_SPECIALTY = "Imported premium furniture: Sectional sofas, Dining sets, Bedroom furniture."

# Business Context from PRD
INTENT_MAPPING = {
    "location": os.getenv("MAPS_URL", "https://goo.gl/maps/mississauga"),
    "financing": os.getenv("FINANCING_URL", "https://example.com/financing"),
    "price": "We offer sectionals from $499, sofas from $299. Visit us to see our full Spring range!",
    "interested": f"Great! Visit us at {os.getenv('STORE_ADDRESS', 'Mississauga Store')}. Show this SMS for an extra 5% off! 🗺️ {os.getenv('MAPS_URL', '')}",
    "not_interested": "No problem! We've updated your preferences. Have a great day.",
    "product_inquiry": "Let me find some suitable products for you..."
}

def classify_intent(message_text: str, products_context: str = "") -> str:
    """Classify the user intent using Groq with product context."""
    if not groq_client:
        return "interested"
        
    prompt = f"""
    You are a concierge for Cozhaven, a premium furniture store in Mississauga.
    Store hours: {STORE_HOURS}.
    Store Specialty: {STORE_SPECIALTY}.
    
    Current available products and samples:
    {products_context}

    Classify this customer SMS into ONE of these categories: 
    'location', 'financing', 'price', 'product_inquiry', 'interested', 'not_interested'.
    
    Message: "{message_text}"
    
    Return ONLY the string of the intent category. Nothing else.
    """
    
    try:
        completion = groq_client.chat.completions.create(
            messages=[{"role": "user", "content": prompt}],
            model="llama3-8b-8192",
            temperature=0,
        )
        intent = completion.choices[0].message.content.strip().lower()
        if intent in INTENT_MAPPING or intent == "product_inquiry":
            return intent
        return "interested" # Default
    except Exception as e:
        print(f"Groq API Error: {e}")
        return "interested"

def get_response_for_intent(intent: str, products_match: str = "", message_text: str = "") -> str:
    """Generate a dynamic, natural response based on the intent and product matches."""
    # If the user asks about specific products, price, or is just generally interested, generate a custom response.
    if groq_client and intent in ['product_inquiry', 'price', 'interested']:
        prompt = f"""
        You are a friendly SMS concierge for Cozhaven, a premium furniture store in Mississauga.
        A customer has texted you: "{message_text}"
        
        The classified intent is: {intent}
        
        Here are the most relevant products in stock:
        {products_match if products_match else "We have a wide selection of furniture!"}
        
        Write a short, engaging, and personalized SMS reply (max 2 sentences). 
        Mention up to 2 specific products from the stock above (including their price) if available.
        Encourage them to visit the store.
        """
        
        try:
            completion = groq_client.chat.completions.create(
                messages=[{"role": "user", "content": prompt}],
                model="llama3-8b-8192",
                temperature=0.7,
                max_tokens=100
            )
            response_text = completion.choices[0].message.content.strip()
            # Clean up if it generates quotes
            if response_text.startswith('"') and response_text.endswith('"'):
                response_text = response_text[1:-1]
            return response_text
        except Exception as e:
            print(f"Groq Chat Error: {e}")
            pass

    # Fallback to static mapping
    if intent == 'price' and products_match:
        return f"We have several options matching your request:\n{products_match}\nVisit us to see them in person!"
        
    return INTENT_MAPPING.get(intent, INTENT_MAPPING["interested"])

def send_message(to_number: str, message_text: str, media_url: Optional[str] = None, channel: str = "sms") -> Optional[str]:
    """Send an SMS or WhatsApp message via Twilio and return the SID."""
    if not twilio_client:
        print(f"Twilio not configured. Would have sent ({channel}): {message_text}")
        return "mock_sid"
    try:
        # Use validated Twilio Phone Number for North America (+1), as Alphanumeric ID isn't supported there.
        # Use Sender ID if target is NOT North America or India (+91) registration restricted.
        from_val = TWILIO_PHONE_NUMBER
        is_north_america = to_number.startswith("+1")
        is_india = to_number.startswith("+91")
        
        if TWILIO_SENDER_ID and not is_north_america and not is_india:
            from_val = TWILIO_SENDER_ID
            
        # WhatsApp prefix handling
        if channel == "whatsapp":
            if not to_number.startswith("whatsapp:"):
                to_number = f"whatsapp:{to_number}"
            if from_val and not from_val.startswith("whatsapp:"):
                from_val = f"whatsapp:{from_val}"

        params = {
            "body": message_text,
            "from_": from_val,
            "to": to_number
        }
        if media_url:
            params["media_url"] = [media_url]
            
        message = twilio_client.messages.create(**params)
        return message.sid
    except Exception as e:
        print(f"Twilio Error sending to {to_number} via {channel}: {e}")
        return None
