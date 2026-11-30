[1mdiff --git a/.github/workflows/playwright.yml b/.github/workflows/playwright.yml[m
[1mindex 3eb1314..539783f 100644[m
[1m--- a/.github/workflows/playwright.yml[m
[1m+++ b/.github/workflows/playwright.yml[m
[36m@@ -1,27 +1,56 @@[m
[31m-name: Playwright Tests[m
[32m+[m[32mname: Playwright CI[m
 on:[m
   push:[m
     branches: [ main, master ][m
   pull_request:[m
     branches: [ main, master ][m
[32m+[m[32m  workflow_dispatch:[m
[32m+[m
[32m+[m[32mpermissions:[m
[32m+[m[32m  contents: read[m
[32m+[m
[32m+[m[32mconcurrency:[m
[32m+[m[32m  group: ${{ github.workflow }}-${{ github.ref }}[m
[32m+[m[32m  cancel-in-progress: true[m
[32m+[m
 jobs:[m
   test:[m
[32m+[m[32m    name: Playwright tests (Chromium)[m
     timeout-minutes: 60[m
     runs-on: ubuntu-latest[m
[32m+[m[32m    if: github.event_name != 'pull_request' || github.event.pull_request.head.repo.full_name == github.repository[m
[32m+[m[32m    env:[m
[32m+[m[32m      BASE_URL: ${{ vars.BASE_URL }}[m
[32m+[m[32m      EVENTHUB_BASE_URL: ${{ vars.EVENTHUB_BASE_URL }}[m
[32m+[m[32m      ECOMMERCE_USERNAME: ${{ secrets.ECOMMERCE_USERNAME }}[m
[32m+[m[32m      ECOMMERCE_PASSWORD: ${{ secrets.ECOMMERCE_PASSWORD }}[m
[32m+[m[32m      ECOMMERCE_PRODUCT_NAME: ${{ vars.ECOMMERCE_PRODUCT_NAME }}[m
[32m+[m[32m      ECOMMERCE_COUNTRY: ${{ vars.ECOMMERCE_COUNTRY }}[m
[32m+[m[32m      PRACTICE_USERNAME: ${{ secrets.PRACTICE_USERNAME }}[m
[32m+[m[32m      PRACTICE_PASSWORD: ${{ secrets.PRACTICE_PASSWORD }}[m
[32m+[m[32m      TEST_FIRST_NAME: ${{ vars.TEST_FIRST_NAME }}[m
[32m+[m[32m      TEST_LAST_NAME: ${{ vars.TEST_LAST_NAME }}[m
[32m+[m[32m      TEST_PHONE: ${{ secrets.TEST_PHONE }}[m
     steps:[m
[31m-    - uses: actions/checkout@v4[m
[31m-    - uses: actions/setup-node@v4[m
[31m-      with:[m
[31m-        node-version: lts/*[m
[31m-    - name: Install dependencies[m
[31m-      run: npm ci[m
[31m-    - name: Install Playwright Browsers[m
[31m-      run: npx playwright install --with-deps[m
[31m-    - name: Run Playwright tests[m
[31m-      run: npx playwright test[m
[31m-    - uses: actions/upload-artifact@v4[m
[31m-      if: ${{ !cancelled() }}[m
[31m-      with:[m
[31m-        name: playwright-report[m
[31m-        path: playwright-report/[m
[31m-        retention-days: 30[m
[32m+[m[32m      - uses: actions/checkout@v4[m
[32m+[m[32m      - uses: actions/setup-node@v4[m
[32m+[m[32m        with:[m
[32m+[m[32m          node-version: 22[m
[32m+[m[32m          cache: npm[m
[32m+[m[32m      - name: Install dependencies[m
[32m+[m[32m        run: npm ci[m
[32m+[m[32m      - name: Install Chromium[m
[32m+[m[32m        run: npx playwright install --with-deps chromium[m
[32m+[m[32m      - name: Run Playwright tests[m
[32m+[m[32m        run: npx playwright test[m
[32m+[m[32m      - name: Upload reports and failure artifacts[m
[32m+[m[32m        if: always()[m
[32m+[m[32m        uses: actions/upload-artifact@v4[m
[32m+[m[32m        with:[m
[32m+[m[32m          name: playwright-ci-artifacts[m
[32m+[m[32m          path: |[m
[32m+[m[32m            playwright-report/[m
[32m+[m[32m            test-results/[m
[32m+[m[32m            allure-results/[m
[32m+[m[32m          if-no-files-found: warn[m
[32m+[m[32m          retention-days: 14[m
