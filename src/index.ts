import { ParkingService } from "./domain/parking/services/ParkingService";
export class App {
    /**
     * Represents the in memory application state.
     * @param parkingService Instance of ParkingService to handle parking operations
     */
    constructor(private readonly parkingService: ParkingService = new ParkingService()) { }

    /**
     * Executes a command and returns the result or an error.
     * @param line Command line input
     * @returns Result string or Error
     */

    execute(line: string): string | Error {
        const [cmd, ...argv] = line.trim().split(/\s+/); // split by whitespace

        if (!cmd) throw Error("Empty command");

        switch (cmd) {
            case 'create_parking_lot':
                return this.parkingService.createParkingLot(parseInt(argv[0]));
            case 'park':
                return this.parkingService.park(argv[0], argv[1]);
            case 'leave':
                return this.parkingService.leave(parseInt(argv[0]));
            case 'status':
                return this.parkingService.getStatus();
            case 'registration_numbers_for_cars_with_colour':
                return this.parkingService.getRegistrationNumbersForColor(argv[0]);
            case 'slot_numbers_for_cars_with_colour':
                return this.parkingService.getSlotNumbersForColor(argv[0]);
            case 'slot_number_for_registration_number':
                return this.parkingService.getSlotNumberForRegistration(argv[0]);
            // case 'exit':
            //     process.exit(0);
            default:
                throw new Error(`Unknown command`);
        }
    }
}
