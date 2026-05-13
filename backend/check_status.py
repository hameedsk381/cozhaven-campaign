import sqlite3

def check_blast_status():
    conn = sqlite3.connect('campaign.db')
    c = conn.cursor()
    
    # Check Campaign 4 (Blast v4)
    c.execute("SELECT status FROM campaign WHERE id=4")
    status_row = c.fetchone()
    
    # Count messages sent for Campaign 4
    c.execute("SELECT status, COUNT(*) FROM message WHERE campaign_id=4 GROUP BY status")
    counts = c.fetchall()
    
    # Get last 5 messages to see path
    c.execute("SELECT lead_id, status, created_at FROM message WHERE campaign_id=4 ORDER BY created_at DESC LIMIT 5")
    recent = c.fetchall()
    
    print(f"Campaign 4 Status: {status_row[0] if status_row else 'NOT FOUND'}")
    print(f"Message counts by status: {dict(counts)}")
    
    # Check for messages in last 5 minutes
    from datetime import datetime, timedelta, timezone
    now_utc = datetime.now(timezone.utc)
    c.execute("SELECT COUNT(*) FROM message WHERE campaign_id=4 AND created_at > ?", ((now_utc - timedelta(minutes=5)).strftime('%Y-%m-%d %H:%M:%S'),))
    recent_count = c.fetchone()[0]
    print(f"Messages sent in last 5 minutes: {recent_count}")

    print("\nRecent activity:")
    for r in recent:
        print(f"  Lead {r[0]}: {r[1]} at {r[2]}")
    
    conn.close()

if __name__ == "__main__":
    check_blast_status()
