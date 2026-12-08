import { Command } from 'commander';
import chalk from 'chalk';
import fs from 'node:fs';
import { validatePage, type PageSpec } from '../registry';

export const validateCommand = new Command('validate')
  .description('Validate a page spec JSON against block manifests, page recipes and component manifests')
  .argument('<file>', 'Path to a page spec JSON file ({ recipe?, seo?, sections: [{ block|component, props? }] })')
  .option('--json', 'Output the full validation report as JSON')
  .action((file, options) => {
    let spec: PageSpec;
    try {
      spec = JSON.parse(fs.readFileSync(file, 'utf8')) as PageSpec;
    } catch (error) {
      console.error(chalk.red(`Could not read page spec: ${error instanceof Error ? error.message : String(error)}`));
      process.exitCode = 1;
      return;
    }

    const result = validatePage(spec);

    if (options.json) {
      console.log(JSON.stringify(result, null, 2));
    } else {
      const { summary } = result;
      console.log(
        chalk.bold(
          `\n${result.valid ? chalk.green('Valid') : chalk.red('Invalid')} — ` +
            `${summary.sections} section(s), ${summary.errors} error(s), ${summary.warnings} warning(s)\n`
        )
      );
      result.issues.forEach((issue) => {
        const label = issue.severity === 'error' ? chalk.red('error') : chalk.yellow('warning');
        const where = issue.section !== undefined ? ` [section ${issue.section}]` : '';
        console.log(`  ${label}${where} ${issue.code}: ${issue.message}`);
        if (issue.fix) console.log(chalk.gray(`    fix: ${issue.fix}`));
      });
      console.log();
    }

    if (!result.valid) process.exitCode = 1;
  });
