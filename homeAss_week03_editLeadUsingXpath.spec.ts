// Import the test function from the Playwright Test package.
import test from "@playwright/test";

// Create an asynchronous test case to verify the Create Lead functionality.
test("Test to verify Create Lead function", async ({ page }) => {

    // Navigate to the LeafTaps application URL.
    await page.goto("https://leaftaps.com/opentaps/control/main");

    // Enter the username into the Username textbox.
    await page.locator("//input[@id='username']").fill("Demosalesmanager");

    // // Enter the password into the Password textbox.
     await page.locator("//input[@id='password']").fill("crmsfa");
    
    // // Click the Login button.
    await page.locator("//input[@class='decorativeSubmit']").click();

    // // Click the CRM/SFA link.
    //await page.locator("//a[text()='CRM/SFA']").click();

    await page.locator("//a[contains(text(),'CRM/SFA')]").click();

    // Navigate to the Leads section.
    await page.locator("//a[text()='Leads']").click();

    //  Open the Find Leads page.
    await page.locator("//a[text()='Find Leads']").click();

    // Search for an existing lead using suitable search criteria
    await page.locator("//input[@id='ext-gen248']").fill("Anu");

    // click the find leads.
     await page.locator("//button[text()='Find Leads']").click();

    // Open the required lead from the search results.
    await page.locator("//a[text()='anu']").click();

    // Navigate to the Edit Lead page.
    await page.locator("//a[text()='Edit']").click();

    //edit the firstName
    await page.locator("//input[@id='updateLeadForm_firstNameLocal']").fill("anu");

    //edit the lastName
     await page.locator("//input[@name='lastNameLocal']").fill("a");

    //edit the companyName
     await page.locator("//input[@id='updateLeadForm_companyName']").fill("TCS");

    //Click update
    await page.locator("//input[@value='Update']").click();


    // Pause the test execution for 5000 milliseconds (5 seconds).
    await page.waitForTimeout(5000);

});