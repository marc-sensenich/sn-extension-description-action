import { getInput, setOutput, setFailed } from '@actions/core';
import { mkdirP } from '@actions/io';
import { existsSync, writeFileSync } from 'fs';
import { dirname } from 'path';
import generateExtensionDescription from './generate.js';


async function run() {
    try {
        // Extension description inputs
        const identifier = getInput('identifier', { required: true });
        const name = getInput('name', { required: true });
        const contentType = getInput('content_type', { required: true });
        const area = getInput('area', { required: true });
        const version = getInput('version', { required: true });
        const description = getInput('description', { required: true });
        const url = getInput('url', { required: true });
        const downloadUrl = getInput('download_url', { required: true });
        const latestUrl = getInput('latest_url');
        const marketingUrl = getInput('marketing_url');
        const thumbnailUrl = getInput('thumbnail_url');
        const dockIconBackgroundColor = getInput('dock_icon_background_color');
        const dockIconForegroundColor = getInput('dock_icon_foreground_color');
        const dockIconBorderColor = getInput('dock_icon_border_color');

        // Ouput file inputs
        const outputPath = getInput('output_path');

        const extensionDescription = generateExtensionDescription({
            identifier: identifier,
            name: name,
            contentType: contentType,
            area: area,
            version: version,
            description: description,
            url: url,
            latestUrl: latestUrl,
            downloadUrl: downloadUrl,
            marketingUrl: marketingUrl,
            thumbnailUrl: thumbnailUrl,
            dockIconBackgroundColor: dockIconBackgroundColor,
            dockIconForegroundColor: dockIconForegroundColor,
            dockIconBorderColor: dockIconBorderColor,
        });

        const extensionDescriptionJSON = JSON.stringify(extensionDescription, null, 2);

        if (outputPath !== '') {
            const outputDirectory = dirname(outputPath);
            if (!existsSync(outputDirectory)) {
                mkdirP(outputDirectory);
            }
            writeFileSync(outputPath, extensionDescriptionJSON);
        }

        setOutput('extension_description', extensionDescriptionJSON);
    } catch (error) {
        console.error(error.message);
        setFailed(error.message);
    }
}

run();
