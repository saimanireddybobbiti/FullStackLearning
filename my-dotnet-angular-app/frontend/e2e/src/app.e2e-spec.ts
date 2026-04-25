import { browser, by, element } from 'protractor';

describe('MyDotnetAngularApp E2E Tests', () => {
  it('should display welcome message', () => {
    browser.get('/');
    expect(element(by.css('app-root h1')).getText()).toEqual('Welcome to MyDotnetAngularApp!');
  });
});