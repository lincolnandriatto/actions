// import core from '@actions/core';

import * as core from '@actions/core';
import * as github from '@actions/github';

async function run() {
  try {
    // 1. Get user input defined in action.yml
   const nameToGreet = core.getInput('who-to-greet');
    console.log(`Hello ${nameToGreet}!`);

    // 2. Access the runner's context (e.g., repository info)
    const context = github.context;
   console.log(`Repository: ${context.repo.owner}/${context.repo.repo}`);

    // Nome do usuário que disparou o evento
    const username = github.context.actor;
    console.log(`O evento foi disparado por: ${username}`);

    console.log(`Informações do remetente:: ${JSON.stringify(github.context.payload.sender)}`);

    // 3. Get the automatic GitHub token from environment variables
    //const token = core.getInput('github-token'); 
    // const token = core.getInput('github-token', { required: true });
    // console.log(`GitHub Token: ${token ? 'Provided' : 'Not Provided'}`); 
    // // 4. Initialize Octokit to make API calls
    // const octokit = github.getOctokit(token);

    // // Example API Call: Add a comment to an issue
    // if (context.payload.issue) {
    //   await octokit.rest.issues.createComment({
    //     owner: context.repo.owner,
    //     repo: context.repo.repo,
    //     issue_number: context.payload.issue.number,
    //     body: `Thank you for posting, ${nameToGreet}!`,
    //   });
    // }

  } catch (error) {
    // Fail the workflow run if something goes wrong
    core.setFailed(error.message);
  }
}

run();
