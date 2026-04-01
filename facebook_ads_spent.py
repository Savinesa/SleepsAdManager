import requests
import json

def get_amount_spent(account_id, access_token):
    """
    Fetch the amount spent from Facebook Ads Manager API.
    
    Args:
        account_id (str): Facebook Ad Account ID (e.g., 'act_766526679655387')
        access_token (str): Facebook API access token
    
    Returns:
        dict: Response containing amount_spent and spend_cap
    """
    # Base URL for Facebook Graph API
    base_url = f"https://adsmanager-graph.facebook.com/v22.0/{account_id}"
    
    # Parameters for the API request
    params = {
        'access_token': access_token,
        'fields': 'amount_spent,spend_cap',
        'method': 'get'
    }
    
    try:
        # Make the GET request
        response = requests.get(base_url, params=params)
        
        # Raise an exception for bad status codes
        response.raise_for_status()
        
        # Parse the JSON response
        data = response.json()
        
        return data
    
    except requests.exceptions.RequestException as e:
        print(f"Error making API request: {e}")
        return None
    except json.JSONDecodeError as e:
        print(f"Error parsing JSON response: {e}")
        return None


if __name__ == "__main__":
    # Your API credentials
    ACCOUNT_ID = "act_766526679655387"
    ACCESS_TOKEN = "EAABsbCS1iHgBRCebdeHGtiXL3KRei2GVgA2zKZB5q2Op3y5MHYBr2Qm0kZBXCQKCiM8kuAZCktNEJC2VVTbndZBVF0PQreHRkxB5iLpx9inoswZB9SGZAMR4qaPoBpFEZB6G3vV3ukPFPd1nZBzuNRm3XqiSuubY75OFynq2yDuNhAjqKZCQ6wlGWFIOZCPzKrja1LZAQZDZD"
    
    # Fetch the data
    result = get_amount_spent(ACCOUNT_ID, ACCESS_TOKEN)
    
    if result:
        print("API Response:")
        print(json.dumps(result, indent=2))
        
        # Extract and display amount spent
        if 'amount_spent' in result:
            amount_spent = result['amount_spent']
            print(f"\n💰 Amount Spent: ${float(amount_spent)/100:.2f}")
        
        # Display spend cap if available
        if 'spend_cap' in result:
            spend_cap = result['spend_cap']
            print(f"📊 Spend Cap: ${float(spend_cap)/100:.2f}")
    else:
        print("Failed to retrieve data from the API")
