import { VM } from "vm2";

export const runJavaScript = (code) => {
  let output = [];
  const vm = new VM({
    timeout:1000,
    sandbox:{
      console: {
        log: (...args) => {
          output.push(args.join(" "));
        }
      }
    }
  });

  try {
    const result = vm.run(code);
    if(result !== undefined){
      output.push(String(result));
    }
    return output.join('\n')
  } catch (error) {
   return `Error: ${error.message}`;
  }
}
