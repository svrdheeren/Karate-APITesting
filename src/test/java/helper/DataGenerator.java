package helper;

import com.github.javafaker.Faker;

import net.minidev.json.JSONObject;

public class DataGenerator {
    
    public static String getUserEmail(){
        Faker faker = new Faker();
        String email = faker.name().firstName().toLowerCase()+faker.random().nextInt(0, 100)+"@test.com";
        return email;
    }
    public static String getUserName(){
        Faker faker = new Faker();
        String name = faker.name().username();
        return name;
    }
    public static JSONObject getRandomArticleValue(){
        Faker faker = new Faker();
        String title = faker.gameOfThrones().character();
        String description = faker.gameOfThrones().city();
        String body = faker.gameOfThrones().quote();
        JSONObject json = new JSONObject();
        json.put("title", title);
        json.put("description", description);
        json.put("body", body);
        return json;
    }
}
