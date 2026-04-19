
Feature: Articles

Background:
    * url appUrl
    * def articleRequestBody = read('classpath:conduitApp/jsonFiles/newArticleRequest.json')
    * def dataGenerator = Java.type('helper.DataGenerator')
    * set articleRequestBody.article.title = dataGenerator.getRandomArticleValue().title
    * set articleRequestBody.article.description = dataGenerator.getRandomArticleValue().description
    * set articleRequestBody.article.body = dataGenerator.getRandomArticleValue().body
Scenario: create and delete article
    Given path "articles"
    And request articleRequestBody
    When method Post
    And status 201
    And response.article.title == articleRequestBody.article.title
    * def articleID = response.article.slug

    Given path "articles", articleID
    When method Delete
    Then status 204
