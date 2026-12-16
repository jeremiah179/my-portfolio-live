print("STARTING MY APP...")
from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/send', methods=['POST'])
def send():
    name = request.form.get('name')
    email = request.form.get('email')
    message = request.form.get('message')
    
    # Save am for file
    with open('messages.txt', 'a') as f:
        f.write(f"Name: {name} | Email: {email} | Message: {message}\n")
    
    return f"<h1>Thank you {name}!</h1><p>Your message don reach Emmanuel. E go reply you soon.</p><a href='/'>Go Back Home</a>"

@app.route('/<page_name>')
def show_page(page_name):
    if page_name.endswith('.html'):
        page_name = page_name.replace('.html', '')
    return render_template(page_name + '.html')

if __name__ == '__main__':
    app.run(debug=True)