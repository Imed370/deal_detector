import unittest
from datetime import datetime, timezone
from unittest.mock import patch
from src.authorization import *
from lib.oauthclient.oauth2api import oauth2api
from lib.oauthclient.model.model import environment

class TestAuthorization(unittest.TestCase):

    def testGetToken(self):
        fake_token = type("Token", (), {"access_token": "123", "token_expiry": datetime.now(timezone.utc)})()
        loadConfigFromEnvFile()

        with patch.object(oauth2api, "get_application_token", return_value=fake_token):
            token_value = getToken(environment.SANDBOX)
            assert token_value == "123"

if __name__ == '__main__':
    unittest.main()