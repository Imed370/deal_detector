import os, sys, json
from datetime import datetime, timezone
from dotenv import load_dotenv
from lib.oauthclient.oauth2api import oauth2api
from lib.oauthclient.credentialutil import credentialutil
from lib.oauthclient.model.model import environment

app_scopes = ["https://api.ebay.com/oauth/api_scope"]
token = None
config_path = os.path.join(os.path.dirname(__file__), "ebay-config.json")

def loadConfigFromEnvFile():
    load_dotenv()
    config = {
        "api.ebay.com": {
            "devid": os.getenv("EBAY_DEV_ID"),
            "certid": os.getenv("EBAY_CLIENT_SECRET"),
            "redirecturi": "",
            "appid": os.getenv("EBAY_APP_ID")
        },
        "api.sandbox.ebay.com": {
            "devid": os.getenv("EBAY_DEV_ID_SANDBOX"),
            "certid": os.getenv("EBAY_CLIENT_SECRET_SANDBOX"),
            "redirecturi": "",
            "appid": os.getenv("EBAY_APP_ID_SANDBOX")
        }
    }
    
    with open(config_path, "w") as f:
        json.dump(config, f)
    print("config file was written",flush=True)

def getToken(environment):
    global token
    print("Token request started",flush=True)

    if token is None or token.token_expiry <= datetime.now(timezone.utc):
        credentialutil.load(config_path)
        oauth2api_inst = oauth2api()
        token = oauth2api_inst.get_application_token(environment, app_scopes)
    return token.access_token