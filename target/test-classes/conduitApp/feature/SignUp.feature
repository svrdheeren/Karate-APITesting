Feature: SignUp

    Background:
    * def dataGenerator = Java.type('helper.DataGenerator')
    Given url appUrl

    
    Scenario: SignUp for app
        * def randomEmail = dataGenerator.getUserEmail()
        * def randomUsername = dataGenerator.getUserName()
        Given path "users"
        And request
        """
            {
                "user": {
                "username": #(randomUsername),
                "email": #(randomEmail), 
                "password": "test3@2026"
                }
            }
        """ 
        When method Post
        Then status 201
        And match response ==
        """
        {
            "user": {
                "id": "#number",
                "email": #(randomEmail),
                "username": #(randomUsername),
                "bio": "##string",
                "image": "#string",
                "token": "#string"
            }
        }
        """ 

    
    Scenario Outline: SignUp Errors
        * def randomEmail = dataGenerator.getUserEmail()
        * def randomUsername = dataGenerator.getUserName()
        Given path "users"
        And request
        """
            {
                "user": {
                "username": <username>,
                "email": <email>, 
                "password": <password>
                }
            }
        """ 
        When method Post
        Then status 422
        And match response == <errorResponse>

    Examples:
    |email              |username           |password       |errorResponse|
    |#(randomEmail)     |"test5@2026"       |"test5@2026"   |{"errors": {"username": ["has already been taken"]}}|
    |"test5@2026.com"   |#(randomUsername)  |"test5@2026"   |{"errors": {"email": ["has already been taken"]}}|
    |"test5@2026.com"   |"test5@2026"       |"test5@2026"   |{"errors": {"email": ["has already been taken"],"username": ["has already been taken"]}}|
    |                   |(randomUsername)   |"test5@2026"   |{"errors": {"email": ["can't be blank"]}}|
    |#(randomEmail)     |                   |"test5@2026"   |{"errors": {"username": ["can't be blank"]}}|