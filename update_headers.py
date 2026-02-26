import os
import re

directory = r'c:\Users\chhi-bat\Desktop\Iptv-website 2'

for filename in os.listdir(directory):
    if filename.endswith('.html'):
        filepath = os.path.join(directory, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()

        # Replace >About< with >About Us< but only for header links
        # specifically <a href="about.html"...>About</a>
        content = re.sub(r'<a\s+href="about\.html"([^>]*)>About</a>', r'<a href="about.html"\1>About Us</a>', content)
        
        # Also replace >Contact< or >Support< with >Contact Us< for contact.html
        content = re.sub(r'<a\s+href="contact\.html"([^>]*)>(?:Contact|Support)</a>', r'<a href="contact.html"\1>Contact Us</a>', content)

        # There are footers as well in some files that might have "About us" vs "About us" (already About us).
        # Let's see if we should just replace only the specific exact matches.
        
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)

print("Finished updating headers.")
