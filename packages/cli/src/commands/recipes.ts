import { Command } from 'commander';
import chalk from 'chalk';
import { getPageRecipe, listPageRecipes, getBlock, loadRegistry } from '../registry';

function exportNameOf(manifest: { name: string; exportName?: string }): string {
  return manifest.exportName ?? manifest.name.replace(/\s/g, '');
}

export const recipesCommand = new Command('recipes')
  .description('List page recipes or show one recipe as a section plan')
  .argument('[recipe]', 'Recipe id (landing, dashboard, directory, content-hub, lead-form, article, pricing, auth)')
  .option('--json', 'Output JSON')
  .action((recipeId, options) => {
    if (!recipeId) {
      const recipes = listPageRecipes();
      if (options.json) {
        console.log(JSON.stringify(recipes, null, 2));
        return;
      }
      console.log(chalk.bold('\nPage Recipes:\n'));
      recipes.forEach((recipe) => {
        console.log(chalk.cyan(`  ${recipe.name}`));
        console.log(chalk.gray(`    ID: ${recipe.id}`));
        console.log(chalk.gray(`    ${recipe.description}`));
        console.log();
      });
      console.log(chalk.gray(`Total: ${recipes.length} recipe(s)`));
      console.log(chalk.gray('\nShow one: slipstream-ui recipes <recipe-id>'));
      return;
    }

    const recipe = getPageRecipe(recipeId);
    if (!recipe) {
      const ids = listPageRecipes().map((entry) => entry.id);
      console.error(chalk.red(`Unknown recipe "${recipeId}". Known: ${ids.join(', ')}`));
      process.exitCode = 1;
      return;
    }

    const exports = new Map(
      loadRegistry().map((manifest) => [manifest.id, exportNameOf(manifest)])
    );
    const sections = recipe.sections.map((section) => {
      const block = getBlock(section.id);
      const componentId = block ? block.component : section.id;
      const tag = exports.get(componentId) ?? componentId;
      return { ...section, tag };
    });

    if (options.json) {
      console.log(JSON.stringify({ ...recipe, sections }, null, 2));
      return;
    }

    console.log(chalk.bold(`\n${recipe.name} (${recipe.id})\n`));
    console.log(chalk.gray(recipe.goal));
    console.log();
    sections.forEach((section, index) => {
      const required = section.required ? '' : chalk.gray(' (optional)');
      console.log(`  ${index + 1}. ${chalk.cyan(`<${section.tag} />`)}${required}`);
      if (section.notes) console.log(chalk.gray(`     ${section.notes}`));
    });
    console.log();
    console.log(chalk.gray(`SEO title: ${recipe.seo.titleGuidance}`));
    console.log(chalk.gray(`SEO description: ${recipe.seo.descriptionGuidance}`));
  });
