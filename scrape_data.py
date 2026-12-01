import json
import requests
from bs4 import BeautifulSoup

# Define key pages from your college site
TARGET_URLS = [
    "https://nec.edu.in",
    "https://nec.edu.in/academics",
    "https://nec.edu.in/coe",
    "https://nec.edu.in/departments",
    "https://nec.edu.in/research",
    "https://nec.edu.in/placement",
    "https://nec.edu.in/iqac-about",
    "https://nec.edu.in/sdg-initiatives-sustainability/index.html",
    "https://nec.edu.in/students",
    "https://alumni.nec.edu.in",
]

extracted_locations = []

for url in TARGET_URLS:
    try:
        res = requests.get(url, timeout=5)
        soup = BeautifulSoup(res.text, 'html.parser')
        
        # Remove navigation bars, scripts, and footers
        for elem in soup(["script", "style", "nav", "footer"]):
            elem.extract()
            
        # Clean extracted text
        text_content = soup.get_text(separator=' ', strip=True)
        
        extracted_locations.append({
            "url": url,
            "title": soup.title.string if soup.title else "College Page",
            "content": text_content[:500]  # Store first 500 clean characters
        })
    except Exception as err:
        print(f"Skipping {url} due to error: {err}")

# Save output locally as prototype JSON data
with open("scraped_data.json", "w") as f:
    json.dump(extracted_locations, f, indent=2)

print("Scraping complete. Saved to scraped_data.json")