describe('Проверка авторизации', function () {

    it('Верный логин и пароль', function () {
         cy.visit('https://login.qa.studio/'); // Зашел на сайт
         cy.get('#mail').type('german@dolnikov.ru');// Ввел верный логин
         cy.get('#pass').type('qa_one_love1');// Ввел верный пароль
         cy.get('#loginButton').click();// Нажать кнопку войти
         cy.get('#messageHeader').contains('Авторизация прошла успешно');// Авторизация успешна
         cy.get('#messageHeader').should('be.visible');// Пользователь видит текст
         cy.get('#exitMessageButton > .exitIcon').should('be.visible');// Пользователь видит крестик
     })
     it('Верный логин и неверный пароль', function () {
         cy.visit('https://login.qa.studio/'); // Зашел на сайт
         cy.get('#mail').type('german@dolnikov.ru');// Ввел верный логин
         cy.get('#pass').type('qa_one_love2');//Ввел неверный пароль
         cy.get('#loginButton').click();// Нажать кнопку войти
         cy.get('#messageHeader').contains('Такого логина или пароля нет');// Авторизация не успешна
         cy.get('#messageHeader').should('be.visible');// Пользователь видит текст
         cy.get('#exitMessageButton > .exitIcon').should('be.visible');// Пользователь видит крестик
     })
     it('Неверный логин и  верный пароль', function () {
         cy.visit('https://login.qa.studio/'); // Зашел на сайт
         cy.get('#mail').type('german@dolnikovv.ru');// Ввел неверный логин
         cy.get('#pass').type('qa_one_love1');//Ввел верный пароль
         cy.get('#loginButton').click();// Нажать кнопку войти
         cy.get('#messageHeader').contains('Такого логина или пароля нет');// Авторизация не успешна
         cy.get('#messageHeader').should('be.visible');// Пользователь видит текст
         cy.get('#exitMessageButton > .exitIcon').should('be.visible');// Пользователь видит крестик
     })
     it('Логика востановления пароля', function () {
         cy.visit('https://login.qa.studio/'); // Зашел на сайт
         cy.get('#forgotEmailButton').click();// Нажать кнопку забыл пароль
         cy.get('#mailForgot').type('german@dolnikov.ru');// Ввел имейл
         cy.get('#restoreEmailButton').click();// нажать кнопку отправить код
         cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail');// код отправлен
         cy.get('#messageHeader').should('be.visible');// Пользователь видит текст
         cy.get('#exitMessageButton > .exitIcon').should('be.visible');// Пользователь видит крестик
     })
     it('Негативный кейс валидации', function () {
         cy.visit('https://login.qa.studio/'); // Зашел на сайт
         cy.get('#mail').type('germandolnikovv.ru');// Ввел  логин без @
         cy.get('#pass').type('qa_one_love1');//Ввел верный пароль
         cy.get('#loginButton').click();// Нажать кнопку войти
         cy.get('#messageHeader').contains('Нужно исправить проблему валидации');// Авторизация не успешна
         cy.get('#messageHeader').should('be.visible');// Пользователь видит текст
         cy.get('#exitMessageButton > .exitIcon').should('be.visible');// Пользователь видит крестик
     })
     it('Проверка на приведение к строчным буквам в логине', function () {
         cy.visit('https://login.qa.studio/'); // Зашел на сайт
         cy.get('#mail').type('GerMan@Dolnikov.ru');// Ввел  логин  
         cy.get('#pass').type('qa_one_love1');//Ввел верный пароль
         cy.get('#loginButton').click();// Нажать кнопку войти
         cy.get('#messageHeader').contains('Авторизация прошла успешно');// Авторизация не успешна
         cy.get('#messageHeader').should('be.visible');// Пользователь видит текст
         cy.get('#exitMessageButton > .exitIcon').should('be.visible');// Пользователь видит крестик
     })
 }) 