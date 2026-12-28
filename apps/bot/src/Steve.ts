import "dotenv/config";

import { SteveClient } from "#lib/SteveClient";
import { container } from "@sapphire/framework";

import * as Sentry from "@sentry/node";

Sentry.init({
	dsn: process.env.SENTRY_DSN,
	environment: process.env.NODE_ENV ?? "development",
	maxBreadcrumbs: 0,
});

const client = new SteveClient();

async function steve() {
	await client.login();
}

steve().catch(container.logger.error.bind(container.logger));
