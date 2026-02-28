import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";

actor {
  type Category = {
    #grocery;
    #tuitionCenter;
    #bookStore;
    #pharmacy;
  };

  type Shop = {
    id : Nat;
    name : Text;
    category : Category;
    address : Text;
    latitude : Float;
    longitude : Float;
    phoneNumber : Text;
    website : ?Text;
  };

  let shops = Map.fromIter<Nat, Shop>([(0, {
    id = 0;
    name = "Fresh Mart";
    category = #grocery;
    address = "123 Main St";
    latitude = 40.7128;
    longitude = -74.0060;
    phoneNumber = "123-456-7890";
    website = ? "www.freshmart.com";
  }), (1, {
    id = 1;
    name = "Math Wizards";
    category = #tuitionCenter;
    address = "456 Elm St";
    latitude = 40.7138;
    longitude = -74.0050;
    phoneNumber = "987-654-3210";
    website = ? "www.mathwizards.com";
  }), (2, {
    id = 2;
    name = "Book Haven";
    category = #bookStore;
    address = "789 Oak St";
    latitude = 40.7148;
    longitude = -74.0040;
    phoneNumber = "555-123-4567";
    website = ? "www.bookhaven.com";
  }), (3, {
    id = 3;
    name = "Health Plus Pharmacy";
    category = #pharmacy;
    address = "321 Pine St";
    latitude = 40.7158;
    longitude = -74.0030;
    phoneNumber = "444-987-6543";
    website = ? "www.healthpluspharmacy.com";
  })].values());
};
