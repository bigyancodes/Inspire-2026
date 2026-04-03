# Deployment Guide for Cloud Babaal (cPanel) - STANDALONE BUILD

This guide uses the highly optimized **Standalone Mode** for Next.js. This method bypasses the `npm install` process entirely, which solves the 503 errors and memory crashes common on shared cPanel hosting.

## Prerequisites

-   **Hosting Plan**: Cloud Babaal (supports Node.js).
-   **Access**: cPanel credentials.
-   **Domain**: Your domain should be pointed to the hosting.

## Step 1: Download Deployment Package

I have compiled a fresh build specifically for this.

1.  **Download `host_standalone.zip`** from your project folder.
    *   *This file contains a pre-built server and all dependencies. You do NOT have to run `npm install` anymore!*

## Step 2: Clean Existing Files (Important!)

1.  **Log in to cPanel** and open **File Manager**.
2.  Navigate to `public_html` and open the `app` folder. If it doesn't exist, **create a new folder** named `app`.
3.  **Select All** files inside `public_html/app`.
4.  **Delete** everything.
    *   *Note: Your `public_html/app` folder must be completely empty before uploading.*

## Step 3: Upload to cPanel

1.  Inside the now empty `public_html/app` folder:
2.  **Upload** the `host_standalone.zip` file.
3.  **Extract** the zip file (Right-click > Extract).
4.  **Delete** the `host_standalone.zip` file after extraction.

> [!WARNING]
> Since we are using file-based storage (`data/admins.json` and `data/jobs.json`), **re-deploying** will **overwrite** your existing data.

## Step 4: Configure Node.js App in cPanel

1.  In cPanel, find the **Software** section and click **Setup Node.js App**.
2.  Click **Create Application** (or edit your existing one).
3.  **Node.js Version**: Select 20.x or 22.x.
4.  **Application Mode**: Select **Production**.
5.  **Application Root**: Enter `public_html/app`.
6.  **Application URL**: Select your domain.
7.  **Application Startup File**: Enter `server.js`.
8.  **Important:** Under the app settings, verify that running `npm install` is bypassed. Just hit "Save" or "Restart" (you do not need to open SSH).

## Step 5: Environment Variables

In the **Setup Node.js App** page, ensure you have your environment variables set:
| Name | Value |
| :--- | :--- |
| `SMTP_HOST` | `inspireintl.com.np` |
| `NODE_ENV` | `production` |
| `PORT` | (Leave this one empty or matching whatever cPanel defaults if it complains, but cPanel automatically gives it a PORT) |

*(Add your other SMTP variables as established before)*

## Step 6: Restart the App

1.  Click the **Restart** button in the Node.js App page.
2.  Visit your website. It should be perfectly fine now!

## Troubleshooting

-   If it still shows 503, verify that your `.htaccess` route rewriting is working correctly, or check `stderr.log` inside `public_html/app`.
-   Since this is a `standalone` build, the `server.js` generated is robust and will bind cleanly to whatever pipe/port LiteSpeed offers.
