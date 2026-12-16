#include <iostream>
using namespace std;

int main() {
    double num1, num2;
    char op;

    cout << "=== EMMANUEL CALCULATOR ===" << endl;
    cout << "Enter first number: ";
    cin >> num1;

    cout << "Enter + - * / : ";
    cin >> op;

    cout << "Enter second number: ";
    cin >> num2;

    if (op == '+') {
        cout << "Answer = " << num1 + num2 << endl;
    }
    else if (op == '-') {
        cout << "Answer = " << num1 - num2 << endl;
    }
    else if (op == '*') {
        cout << "Answer = " << num1 * num2 << endl;
    }
    else if (op == '/') {
        if (num2 == 0) {
            cout << "You cannot divide by 0!" << endl;
        } else {
            cout << "Answer = " << num1 / num2 << endl;
        }
    }
    else {
        cout << "Wrong operator! Use + - * /" << endl;
    }

    cout << "Thank you for using my calculator!" << endl;
    return 0;
}