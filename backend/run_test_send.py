import sqlite3
import requests

def test_send_to_specific_number(phone_number: str):
    conn = sqlite3.connect('c:/Users/cogni/campagn/backend/campaign.db')
    cursor = conn.cursor()
    cursor.execute("SELECT id FROM lead WHERE phone_number = ?", (phone_number,))
    lead = cursor.fetchone()
    conn.close()
    
    if not lead:
        print(f"Lead {phone_number} not found. Please run the script again after the lead is created.")
        return
        
    lead_id = lead[0]
    print(f"Triggering test message to lead {lead_id}...")
    try:
        data = {
            "template": "Hi {{FirstName}}, this is a test from the new Cozhaven Shop system! Our new IKEA-style catalog is live. Reply if you can see this.",
            "media_url": "https://cozhaven.com/cdn/shop/files/16_4d242b68-5074-4fb9-8f69-1ec5e8645308.jpg"
        }
        # Use timeout to avoid hanging
        response = requests.post(f"http://localhost:8000/leads/{lead_id}/send_test", data=data, timeout=10)
        if response.status_code == 200:
            print("✅ TEST MESSAGE SENT SUCCESSFULLY!")
            print(f"SID: {response.json().get('sid')}")
        else:
            print(f"❌ Failed to send test. Status: {response.status_code}")
            print(response.text)
    except Exception as e:
        print(f"Error calling API: {e}")

if __name__ == "__main__":
    test_send_to_specific_number("+16478069820")
