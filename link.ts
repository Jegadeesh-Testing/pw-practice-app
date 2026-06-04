// //*[text()='kabutarmar23']//following::div[contains(text(),'Ranga')]

// //span[text()='Admin']

// Inside that directory, you can run several commands:

//   npx playwright test
//     Runs the end-to-end tests.

//   npx playwright test --ui
//     Starts the interactive UI mode.

//   npx playwright test --project=chromium
//     Runs the tests only on Desktop Chrome.

//   npx playwright test example
//     Runs the tests in a specific file.

//   npx playwright test --debug
//     Runs the tests in debug mode.

//   npx playwright codegen
//     Auto generate tests with Codegen.

// We suggest that you begin by typing:

//     npx playwright test

// And check out the following files:
//   - .\tests\example.spec.ts - Example end-to-end test
//   - .\playwright.config.ts - Playwright Test configuration

// browser- browser is the actual instance of the  application
// browser context - context is the isolation session like incognito mode session
// page- page is represents each tabs

// we use browser context instead page bcoz context will create different session inside the same browser

// if we use page always it will consume more memory and execution time will be increase

// Keyboard event in selenium:
// Actions action=new Actions(driver)
// actions.keydown('keys.control').sendKeys("a").keyUp("keys.control").perform();

// in playwright:
// await page.keyboard.up('Control')
// page.keyboard.press('a')
// page.keyboarddown('control')

// or
// page.keyBoard.press('controlOrMeta+a')
// page.keyBoard.press('shift+a')

// ========================================================
// //table[@name='BookTable']//td[contains(text(),'Ani')]//preceding-sibling::td

// //table[@name='BookTable']//td[contains(text(),'Ani')]//preceding-sibling::td

// //td[contains(text(),'System')]//following-sibling::*[contains(text(),'MB/s')]

// //*[@id='productTable']//td[contains(text(),'Tablet')]//following-sibling::*[input]

// https://www.udemy.com/course/advanced-playwright-typescript-project-cicd-allure/

// https://hexaware.udemy.com/course/playwright-from-zero-to-hero/

// https://hexaware.udemy.com/course/master-playwright-docker-cucumber-jenkins/

// Advanced Playwright Typescript Project - CI/CD - Allure

// npm init -y - to initiate package.json file its herart of node project

// npm install -D playwright@latest
 
// npm install -D ts-node typescript

// npm install -D expect


// npx playwright install --chromium
// do download browsers

// npm install -D dotdev
// npm install -D cross-dev

// ============================================================
// import java.util.*;

// public class Main {
//     public static void main(String[] args) {
      
//       String s="HELLO JEGADEESH".toLowerCase();
      
      
      
//       for(String word:s.split(" "))
//       {
//         System.out.print(Character.toUpperCase(word.charAt(0))+ word.substring(1)+" ");
//       }
      
//       }
// }
// ========================================================================
// https://hexawareonline-my.sharepoint.com/:p:/r/personal/2000115303_hexaware_com/_layouts/15/doc2.aspx?sourcedoc=%7BE92164DB-4861-4286-AF3A-B1BBBB45A0FC%7D&file=Playwright_Training_Enhanced-FinalDoc_BDD_April.pptx&action=edit&mobileredirect=true

// https://www.youtube.com/watch?v=xWO8MSY59c0

// https://www.youtube.com/watch?v=TxjS3cVbcjQ

// https://www.youtube.com/watch?v=b0J-lHpPP5Q

// https://practicetestautomation.com/practice-test-login/

// https://circleci.com/blog/understanding-playwright-test-hooks-and-ci/#:~:text=The%20four%20primary%20hooks%20for%20Playwright%20are:

// https://playwright.dev/docs/ci-intro

// https://playwright.dev/docs/test-parameterize#:~:text=env%20files%E2%80%8B,directly%20in%20the%20configuration%20file.&text=playwright.config.ts-,import%20%7B%20defineConfig%20%7D%20from%20%27@playwright/test%27;,env%22%20file.&text=%7D-,%7D);,any%20variables%20you%27d%20like.&text=Run%20tests%20as%20usual%2C%20your%20environment%20variables%20should%20be%20picked%20up.

// https://stackoverflow.com/questions/70861292/playwright-tests-using-variable-from-env-file#:~:text=dotenv-cli,%22:%20%7B%20...%20%22

// https://www.youtube.com/watch?v=UFL8lLjmlFM

// https://www.youtube.com/watch?v=5wSztvWhx14

// https://medium.com/@dksoni0812/effective-environment-configuration-in-playwright-a-comprehensive-guide-c003e63c59dd

// https://medium.com/@sajith-dilshan/secure-credential-management-in-playwright-0cf75c4e2ff4

// https://medium.com/@sajith-dilshan/playwright-error-handling-explained-common-errors-strict-mode-and-best-practices-63fac0949ea0

// https://medium.com/javarevisited/playwright-fixtures-a-complete-guide-for-scalable-test-automation-e41446872abb

// https://github.com/Jegadeesh-Testing/pw-practice-app


// ========================================================================
