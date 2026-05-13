import os
import sys

# Ensure backend directory is in path
sys.path.append('c:/Users/cogni/campagn/backend')

import logic

to_number = "+16478069820"
message = "Test message from CLI"
media_url = "https://cozhaven.com/cdn/shop/files/16_4d242b68-5074-4fb9-8f69-1ec5e8645308.jpg"
channel = "whatsapp" # change to "sms" if needed

print(f"Attempting to send to {to_number} via {channel}...")
sid = logic.send_message(to_number, message, media_url, channel=channel)

if sid:
    print(f"Success! SID: {sid}")
else:
    print("Failed to send.")
