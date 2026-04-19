Feature: Add Likes

Background:
    * url appUrl

Scenario: add likes
    Given path 'articles',slug, 'favorite'
    And request {}
    When method Post
    Then status 200
    * def likesCount = response.article.favoritesCount
    * print "Likes count in AddLikes Feature is: " + likesCount