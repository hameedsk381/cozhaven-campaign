import sqlite3
conn = sqlite3.connect('c:/Users/cogni/campagn/backend/campaign.db')
cursor = conn.cursor()
cursor.execute("SELECT lead.phone_number, message.status FROM message JOIN lead ON message.lead_id = lead.id WHERE message.status = 'sent'")
print(cursor.fetchall())
conn.close()
