import { execSync } from 'child_process';
execSync('git checkout -- public/sql', {stdio: 'inherit'});
console.log('reverted');
