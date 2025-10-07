# Parking Lot

## Overview
TypeScript CLI that simulates a parking lot ticketing system and supports both file-based and interactive modes

## Setup
1)  Extract .zip file
2) Ensure the root folder of the project is named as: <strong>parking_lot</strong>
3) Note: The current implementation only works successfully for Linux (because of shell scripts)
4) Open terminal in root folder of project and execute commands.<br/>
This assigns current user group(u)- read(r), write(w): create builds and execute(x): run tests
```sh
chmod u+r+w+x bin/setup.sh
chmod u+r+w+x bin/parking_lot.sh
```
5) Documentation on setup.sh: 
```text
Usage: bin/setup.sh [OPTIONS]

Options:
  -f    Removes existing build, and rebuilds.
  -s    Skip tests.
  -h    Show help.

Examples:
  bin/setup.sh
  bin/setup.sh -s
  bin/setup.sh -f -s
```
6) Execute command: `bin/setup.sh` to create a build (first time): Installs dependencies, Runs tests and Displays its coverage.
<br />
For more coverage details: Refer `coverage/` folder after executing setup command.
<br/>
<br/>

*<strong>Note</strong>: Make sure npm is installed.*

## Run (file mode)
- Open terminal in the project's root folder
- Execute script: `/bin/parking_lot bin/file_input.txt` to view the results
- If you have a custom script, you can pass the file's absolute path and test it out.
- <strong>Example</strong>: bin/parking_lot.sh \<full/directory/of/file\>.txt
- Note: If an error occurs due to invalid input in file, the program terminates. This is to prevent unexpected results/behaviour (only in file mode)

## Run (interactive)
- Open terminal in the project's root folder
- Execute script: `/bin/parking_lot` to launch an interactive session. 
- To exit: type `exit` and press `Enter`, or press `CTRL/CMD + D` (Keyboard Interrupt)

## Try it out:

### Paste it in interactive mode line-by-line or create a file, paste them, and try it out

#### Input

```text
create_parking_lot 6
park KA-01-HH-1234 White
park KA-01-HH-9999 White
park KA-01-BB-0001 Black
park KA-01-HH-7777 Red
park KA-01-HH-2701 Blue
park KA-01-HH-3141 Black
leave 4
status
registration_numbers_for_cars_with_colour White
slot_numbers_for_cars_with_colour White
slot_number_for_registration_number KA-01-HH-3141
slot_number_for_registration_number MH-04-AY-1111
```

#### Expected Results
```
Created a parking lot with 6 slots
Allocated slot number: 1
Allocated slot number: 2
Allocated slot number: 3
Allocated slot number: 4
Allocated slot number: 5
Allocated slot number: 6
Slot number 4 is free
Slot No.  Registration No  Colour
1         KA-01-HH-1234    White
2         KA-01-HH-9999    White
3         KA-01-BB-0001    Black
5         KA-01-HH-2701    Blue
6         KA-01-HH-3141    Black
KA-01-HH-1234, KA-01-HH-9999
1, 2
6

```

*<strong>Note</strong>: Code has been extensively tested for integration, common edge cases, and for large volume of data. Uses min-heap to efficiently manage slots.*

___
### For Windows:
1) Install npm
2) Extract zip file and ensure its root folder is named: <strong>parking_lot</strong> 
3) Install dependencies: `npm ci`
<br />
Incase of any issues with packages, delete package-lock.json and run `npm install`
4) Create build: `npm run build`
5) Execute tests: `npm run test:coverage`
6) Run the program:
<br />
File Mode: `node dist/cli.js bin/file_input.txt`
<br/>
Interactive Mode: `node dist/cli.js`

## Contact


- 📞 **Phone:** [+91 86705 30322](tel:+918670530322)  
- 📧 **Email:** [dipanshumahato@gmail.com](mailto:dipanshumahato@gmail.com)  
- 💼 **LinkedIn:** [LinkedIn](https://www.linkedin.com/in/dipanshu-mahato)
- 📄 **Resume:** [Click here to view resume](https://drive.google.com/file/d/12hDGLA_cS2VThrIP3wopNzHmWnOygzlq/view?usp=sharing)


Thank you