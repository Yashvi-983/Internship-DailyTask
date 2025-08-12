const fs = require('fs')
const { resolve } = require('path')
const { data } = require('react-router-dom')
const readline = require('readline')
const rl = readline.createInterface({input: process.stdin, output: process.stdout})
function input(answer){
    return new Promise((resolve) => {
        rl.question(answer, resolve)
    })
}

async function Menu(){
    console.log(`Choose Operation: 
        1. Add 
        2. View
        3. Search
        4. Delete
        5. Update
        6. Sort
        7. Count`
    )

    const choice = await input('Enter Operation: ')

    switch(choice){
        case '1':
            await Add()
            break
        case '2':
            await View()
            break
        case '3':
            await Search()
            break;
        case '4':
            await Delete()
            break;
        case '5':
            await Update()
            break
        case '6':
            await Sort()
            break;
        case '7':
            await Count()
            break;
        default:
            console.log('Invalid Operation!!')
            rl.close()
            return
    }
}

async function Add() {
    let student_name = await input('Enter Student Name: ')

    if(student_name == ''){
        console.error('Name cannot be empty!! Enter Again')
        Add()
    }
    
    let student_age;
    while(isNaN(student_age) || student_age <= 0){
        student_age = await input('Please enter a valid age: ')
        if(student_age !== null){
            student_age = Number(student_age)
        } else{
            break;
        }
    }
    let student_course = await input('Enter Student Course: ')

    let stu_details = {
        student_name,
        student_age,
        student_course
    }

    let stringifydata = JSON.stringify(stu_details, null, 2)

    fs.appendFile('students.json', stringifydata, 'utf-8', (err, data) => {
        console.log('Data Added Successfully...')
        return Menu()
    })

}

async function View(){
    fs.readFile('students.json', 'utf-8', (err, data)=>{
        console.log('Data of All Students:\n ', data)
        return Menu()

    })
}

async function Search(){
    let name = await input('Enter Student Name: ')
    try {
        let file_content = fs.readFile('students.json', 'utf-8', (err, data)=>{
            if(err){
                console.error('Error occurred!!', err)
            }
        })

        let userData = JSON.parse(file_content)
        let user = userData.find(u => u.name === name)
        console.log(user)
    } catch (error) {
        console.error('Error reading or parsing data',error)
    }

}

async function Delete(){
}
function Update(){}
function Sort(){}
function Count(){}
Menu()

