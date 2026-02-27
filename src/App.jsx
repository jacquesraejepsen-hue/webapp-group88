import React from "react";
import "./App.css";

function App() {
  const principles = {
    Encapsulation: {
      definition: "Encapsulation is the bundling of data and methods that operate on that data within one unit, like a class.",
      code: `class Person:
    def __init__(self, name, age):
        self.__name = name   # private attribute
        self.__age = age

    def get_info(self):
        return f"{self.__name} is {self.__age} years old"

p = Person("Alice", 30)
print(p.get_info())`
    },
    Abstraction: {
      definition: "Abstraction hides implementation details and shows only essential features.",
      code: `from abc import ABC, abstractmethod

class Animal(ABC):
    @abstractmethod
    def make_sound(self):
        pass

class Dog(Animal):
    def make_sound(self):
        return "Woof!"

dog = Dog()
print(dog.make_sound())`
    },
    Inheritance: {
      definition: "Inheritance allows a class to derive properties and methods from another class.",
      code: `class Vehicle:
    def move(self):
        print("Vehicle is moving")

class Car(Vehicle):
    def move(self):
        print("Car is driving")

c = Car()
c.move()`
    },
    Polymorphism: {
      definition: "Polymorphism allows methods to do different things based on the object it is acting upon.",
      code: `class Bird:
    def sound(self):
        return "Chirp"

class Cat:
    def sound(self):
        return "Meow"

def animal_sound(animal):
    print(animal.sound())

animal_sound(Bird())
animal_sound(Cat())`
    }
  };

  return (
    <div className="App">
      <header>
        <h1>OOP Principles</h1>
      </header>

      <main className="grid">
        {Object.entries(principles).map(([name, content]) => (
          <section key={name} className="card">
            <h2>{name}</h2>
            <p>{content.definition}</p>
            <pre>
              <code>{content.code}</code>
            </pre>
          </section>
        ))}
      </main>

      <footer>
        <p>JACQUES PRINS</p>
      </footer>
    </div>
  );
}

export default App;
