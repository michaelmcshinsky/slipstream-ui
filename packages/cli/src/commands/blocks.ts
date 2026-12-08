import { Command } from 'commander';
import chalk from 'chalk';
import { listBlocks } from '../registry';

export const blocksCommand = new Command('blocks')
  .description('List available page blocks (composable page sections)')
  .option('-c, --category <category>', 'Filter by category (chrome, marketing, app, content)')
  .option('--json', 'Output JSON')
  .action((options) => {
    let blocks = listBlocks();

    if (options.category) {
      blocks = blocks.filter((block) => block.category === options.category);
    }

    if (options.json) {
      console.log(JSON.stringify(blocks, null, 2));
      return;
    }

    console.log(chalk.bold('\nAvailable Blocks:\n'));

    blocks.forEach((block) => {
      console.log(chalk.cyan(`  ${block.name}`));
      console.log(chalk.gray(`    ID: ${block.id}`));
      console.log(chalk.gray(`    Renders: ${block.component}`));
      console.log(chalk.gray(`    Category: ${block.category}`));
      console.log();
    });

    console.log(chalk.gray(`Total: ${blocks.length} block(s)`));
  });
