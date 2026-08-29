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

  } catch (error) {
    // Fail the workflow run if something goes wrong
    core.setFailed(error.message);
  }
}

run();
