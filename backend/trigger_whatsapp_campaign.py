import requests
import json

BASE_URL = "http://localhost:8000"

def run_whatsapp_campaign():
    # 1. Create a new WhatsApp campaign
    campaign_data = {
        "name": "WhatsApp Premium Launch",
        "template": "Hi {{FirstName}}, we've just restocked our premium Sectionals! View the collection here: https://cozhaven.com/collections/sectionals. Reply YES for more info! 🛋️",
        "media_url": "https://cozhaven.com/cdn/shop/files/16_4d242b68-5074-4fb9-8f69-1ec5e8645308.jpg",
        "channel": "whatsapp",
        "status": "scheduled"
    }
    
    print("Creating WhatsApp Campaign...")
    try:
        create_res = requests.post(f"{BASE_URL}/campaigns", json=campaign_data)
        if create_res.status_code != 200:
            print(f"Failed to create campaign: {create_res.text}")
            return
        
        campaign = create_res.json()
        campaign_id = campaign['id']
        print(f"Successfully created campaign! ID: {campaign_id}")
        
        # 2. Trigger the campaign
        print(f"Launching Campaign {campaign_id}...")
        trigger_res = requests.post(f"{BASE_URL}/campaigns/{campaign_id}/send")
        if trigger_res.status_code == 200:
            print("✅ CAMPAIGN LAUNCHED SUCCESSFULLY!")
            print(trigger_res.json().get('message'))
        else:
            print(f"❌ Failed to launch: {trigger_res.text}")
            
    except Exception as e:
        print(f"Error: {e}. Is the backend server running at {BASE_URL}?")

if __name__ == "__main__":
    run_whatsapp_campaign()
