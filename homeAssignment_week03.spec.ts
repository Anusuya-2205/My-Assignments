//  Home Assignment – Week03
//Module Accounts – Create Account

// Import the test function from the Playwright Test package.
import test from "@playwright/test";

// Create an asynchronous test case to verify the Create Lead functionality.
test("Test to verify Create Lead function", async ({ page }) => {

    // Navigate to the LeafTaps application URL.
    await page.goto("https://leaftaps.com/opentaps/control/main");

    // Enter the username into the Username textbox.
    await page.getByRole("textbox", { name: "Username" }).fill("Demosalesmanager");

    // Enter the password into the Password textbox.
    await page.getByRole("textbox", { name: "Password" }).fill("crmsfa");

    // Click the Login button.
    await page.getByRole("button", { name: "Login" }).click();

    // Click the CRM/SFA link.
    await page.getByText("CRM/SFA").click();

    // Click the Accounts
    await page.getByRole("link", { name: " Accounts " }).click();

    //Click the Create Account
    //await page.getByText("Create Account", {exact: true }).click();

     await page.getByRole("link", { name: "Create Account" }).click();

    // Enter Account Name as Testleaf Digital Solutions
    await page.locator("#accountName").fill("Testleaf Digital Solutions");

    // Enter Site Name as Chennai Office.
     await page.locator("#officeSiteName").fill("Chennai Office");

    // The selectOption() method is used when the dropdown is implemented using a <select> tag.

    // Select Industry as Computer Software.
    await page.locator('[name="industryEnumId"]').selectOption([{index:3}]);

    // Select Ownership as Corportation.
     await page.locator('[name="ownershipEnumId"]').selectOption([{index:5}]);

    // Enter Website as https://www.testleaf.com
     await page.locator('[name="primaryWebUrl"]').fill("https://www.testleaf.com");

    // Enter Billing City, State and Country
    // Enter To Name
     await page.locator('[name="generalToName"]').fill("Anu");

    // Enter Address Line1
     await page.locator('[name="generalAddress1"]').fill("Chennai");

    // Enter City
     await page.locator('[name="generalCity"]').fill("Chennai");

    // Enter State
    await page.locator('[name="generalStateProvinceGeoId"]').selectOption([{index:3}]);
    
    // Click Create Account Button
     await page.locator(".smallSubmit").click();
    
    

    // Pause the test execution for 5000 milliseconds (5 seconds).
    await page.waitForTimeout(5000);

});


