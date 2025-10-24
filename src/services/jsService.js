import { VM } from "vm2";

export const runJavaScript = (code) => {
  const vm = new VM({
    timeout:1000,
    sandbox:{}
  });

  const result = vm.run(code);
  return result
}
