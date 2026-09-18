import React from 'react';
import { render, screen } from '@testing-library/react'; // Importing render and screen from React Testing Library generally used for rendering components and querying the DOM
import '@testing-library/jest-dom'; // To check delayed rendering and other DOM assertions
import Hero from "../landing_page/home/Hero";

// Test case to check if the Hero component renders correctly
//Test Suite for the Hero component
describe('Hero component', () => {
  test('renders the Hero Image', () => {
    render(<Hero />);
    const heroImage = screen.getByAltText('Hero Image'); // Hero Image is the alt text for the image in the Hero component to retrieve the image element from the DOM.Alt text is used for accessibility and testing purposes.
    expect(heroImage).toBeInTheDocument(); // TobeInTheDocument() is a Jest matcher that checks if the element is present in the DOM.
    expect(heroImage).toHaveAttribute('src', 'media/images/homeHero.png'); // ToHaveAttribute() is a Jest matcher that checks if the element has the specified attribute with the expected value. In this case, it checks if the hero image has the correct source path. It checks if the image source is set to 'media/images/homeHero.png', which is the expected path for the hero image in the Hero component.
    });

    test('renders signup button', () => {
    render(<Hero />);
    const signupButton = screen.getByRole('button', { name: '/signup now/i' }); // Get the signup button element by its role and name. The name is case-insensitive due to the use of the 'i' flag in the regex pattern.
    expect(signupButton).toBeInTheDocument(); // Check if the signup button is present in the DOM.
    expect(signupButton).toHaveClass('btn-primary');// Check if the signup button has the class 'btn-primary', which is expected for styling purposes.
    });

});


  