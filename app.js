const express = require('express');
const path = require('path');
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/calculate', (req, res) => {
  const { num1, num2, operation } = req.body;
  let n1 = parseFloat(num1);
  let n2 = parseFloat(num2);
  let error = '';
  let result;

  if (isNaN(n1) || isNaN(n2)) {
    error = 'Please enter valid numbers.';
  } else {
    switch (operation) {
      case 'add':
        result = n1 + n2;
        break;
      case 'subtract':
        result = n1 - n2;
        break;
      case 'multiply':
        result = n1 * n2;
        break;
      case 'divide':
        if (n2 === 0) {
          error = 'Cannot divide by zero.';
        } else {
          result = n1 / n2;
        }
        break;
      default:
        error = 'Invalid operation.';
    }
  }

  let responseHtml = `
    <h2>Kids Calculator</h2>
    <form method="POST" action="/calculate">
      <input type="text" name="num1" placeholder="First number" value="${num1}" required>
      <input type="text" name="num2" placeholder="Second number" value="${num2}" required>
      <select name="operation">
        <option value="add" ${operation==='add'?'selected':''}>Add</option>
        <option value="subtract" ${operation==='subtract'?'selected':''}>Subtract</option>
        <option value="multiply" ${operation==='multiply'?'selected':''}>Multiply</option>
        <option value="divide" ${operation==='divide'?'selected':''}>Divide</option>
      </select>
      <button type="submit">Calculate</button>
    </form>
    <br>
    ${error ? `<span style='color:red;'>${error}</span>` : `<span>Result: ${result}</span>`}
    <br><br>
    <a href="/">Try again</a>
  `;
  res.send(responseHtml);
});

app.listen(3000, () => {
  console.log('Calculator app listening on port 3000');
});
