Feature: Test conduit API


Background:
    Given url appUrl

    Scenario: Get all tags
        Given path "tags"
        When method Get
        Then status 200
        And match response.tags contains ["Test","Enroll"]
        And match response.tags !contains ["Baby"]
        And match response.tags == "#array"
        And match each response.tags == "#string"

    Scenario: Get 10 articles from page
        * def timeValidator = read('classpath:helper/timeValidator.js')
        Given params { limit: 10, offset: 0}
        Given path "articles"
        When method Get
        Then status 200
        And match response == {"articles": "#[10]", "articlesCount":11}
        And match each response.articles ==
        """
        {
            "slug": "#string",
            "title": "#string",
            "description": "#string",
            "body": "#string",
            "tagList": "#array",
            "createdAt": "#? timeValidator(_)",
            "updatedAt": "#? timeValidator(_)",
            "favorited": "#boolean",
            "favoritesCount": "#number",
            "author": {
                "username": "#string",
                "bio": "##string",
                "image": "#string",
                "following": "#boolean"
                }
        }
        """

Scenario: Conditional Logic
        Given params { limit: 10, offset: 0}   
        Given path "articles"
        When method Get
        Then status 200
        * def favoritesCount = response.articles[0].favoritesCount
        * def article = response.articles[0]

       # * if (favoritesCount == 0) karate.call('classpath:helper/AddLikes.feature', article)
       * def result = favoritesCount == 0? karate.call('classpath:helper/AddLikes.feature', article).likesCount : favoritesCount
        Given params { limit: 10, offset: 0}   
        Given path "articles"
        When method Get
        Then status 200
        And match response.articles[0].favoritesCount == 1


Scenario: Retry Logic
        * configure retry = { count: 5, interval: 5000}
        Given params { limit: 10, offset: 0}   
        Given path "articles"
        And retry until response.articles[0].favoritesCount == 1
        When method Get
        Then status 200


Scenario: Sleep Logic
        * def sleep = function(pause){java.lang.Thread.sleep(pause)}
        Given params { limit: 10, offset: 0}   
        Given path "articles"
        And retry until response.articles[0].favoritesCount == 1
        When method Get
        * eval sleep(5000)
        Then status 200


@debug
Scenario: Number to String
    * def a = 10
     * print "value of a: " + a.toString()
    * match a.toString() == "10"


Scenario: String to Number
    * def a = parseInt("10")
    * print "value of a: " + a
    * match a == 10