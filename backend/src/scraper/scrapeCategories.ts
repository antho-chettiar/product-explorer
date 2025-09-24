import { PlaywrightCrawler, Dataset } from 'crawlee';

export const scrapeCategories = async () => {
    const crawler = new PlaywrightCrawler({
        async requestHandler({ page }) {
            const categories = await page.$$eval(
                '.nav-category > a', // CSS selector for category links
                (links) => links.map((link) => ({
                    title: (link as any).textContent?.trim(),
                    url: (link as any).getAttribute('href'),
                }))
            );
            await Dataset.pushData(categories);
        },
    });

    await crawler.run(['https://www.worldofbooks.com/']);
};
