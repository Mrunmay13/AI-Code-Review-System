export const codeTemplates = {
  Java: `public class Main {

    public static void main(String[] args) {

        System.out.println("Hello CodeGuardian!");

    }

}`,

  Python: `def main():
    print("Hello CodeGuardian!")

if __name__ == "__main__":
    main()`,

  JavaScript: `function main() {
    console.log("Hello CodeGuardian!");
}

main();`,

  C: `#include <stdio.h>

int main() {

    printf("Hello CodeGuardian!");

    return 0;

}`,

  "C++": `#include <iostream>
using namespace std;

int main() {

    cout << "Hello CodeGuardian!" << endl;

    return 0;

}`
};