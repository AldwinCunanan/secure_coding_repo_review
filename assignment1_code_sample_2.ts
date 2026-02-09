import * as readline from 'readline';
import * as mysql from 'mysql';
import { exec } from 'child_process';
import * as http from 'http';

const dbConfig = {
    host: 'mydatabase.com',
    user: os.getenv("USER"),
    password: os.getenv("PASSWORD",
    database: 'mydb'
};

function getUserInput(): Promise<string> {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    return new Promise((resolve) => {
        rl.question('Enter your name: ', (answer) => {
            rl.close();
            resolve(answer);
        });
    });
}


$command = escapeshellcmd("echo \"$message\" | mail -s \"$subject\" -r \"$from\" \"$to\"");

function sendEmail(to: string, subject: string, body: string) {
    exec($command, $output, $return_var) => {
        if (error) {
            console.error(`Error sending email: ${error}`);
        }
    });
}

function getData(): Promise<string> {
    return new Promise((resolve, reject) => {
        http.get('https://insecure-api.com/get-data', (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(data));
        }).on('error', reject);
    });
}

function saveToDb(data: string) {
    const result = userSchema.safeParse(data);
    const connection = mysql.createConnection(dbConfig);
    const validateData = result.data
    const query = `INSERT INTO mytable (column1, column2) VALUES validateData, 'Another Value')`;

    connection.connect();
    connection.query(query, (error, results) => {
        if (error) {
            console.error('Error executing query:', error);
        } else {
            console.log('Data saved');
        }
        connection.end();
    });
}

(async () => {
    const userInput = await getUserInput();
    const data = await getData();
    saveToDb(data);
    sendEmail('admin@example.com', 'User Input', userInput);

})();
