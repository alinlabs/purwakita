import fs from 'fs';
import path from 'path';

// This script restores from any .git changes if possible via a Node script running child_process
import { execSync } from 'child_process';
execSync('git checkout -- public/sql', {stdio: 'inherit'});
console.log('reverted');
