export class App {
    // TODO: Create in-memory objects to represent parking lot state

    execute(line: string): string | Error {
        const [cmd, ...argv] = line.trim().split(/\s+/); // split by whitespace
        if (!cmd) throw Error("Empty command");
        
        switch (cmd) {
            case 'create_parking_lot':
                // TODO: implement
                console.log('Created a parking lot with x slots');
                return "";
            case 'park':
                // TODO: implement
                console.log('Allocated slot number: x');
                return "";
            case 'leave':
                // TODO: implement
                console.log('Slot number x is free');
                return "";
            case 'status':
                // TODO: implement
                console.log('Slot No.\tRegistration No\tColour');
                return "";
            case 'registration_numbers_for_cars_with_colour':
            case 'slot_numbers_for_cars_with_colour':
            case 'slot_number_for_registration_number':
                // TODO: implement
                return "";
            // case 'exit':
            //     process.exit(0);
            default:
                throw new Error(`Unknown command`);
        }
    }
}
