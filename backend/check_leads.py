import sqlite3
conn = sqlite3.connect('c:/Users/cogni/campagn/backend/campaign.db')
cursor = conn.cursor()
cursor.execute("SELECT count(*) FROM lead")
print(cursor.fetchone()[0])
conn.close()
