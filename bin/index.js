#!/usr/bin/env node

import { program } from "commander";
import gameState from "../src/lib/state.js";
import { showMainMenu } from "../src/lib/gameLogic.js";
import { argv } from "node:process";

showMainMenu(gameState);
program.parse(argv);
