Feature: Ecommerce website

    Scenario: Placing an Order
        Given Users details
        When Adding product to the cart
        Then verify the item is added to the cart
        When Enter valid details to place the order
        Then verify order is present in the order History
