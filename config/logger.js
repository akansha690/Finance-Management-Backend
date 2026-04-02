import { createLogger, format, transports } from 'winston'
import DailyRotateFile from "winston-daily-rotate-file";

const logger = createLogger({  // Initializes a new logger instance.
  level: 'info',
  format: format.combine(      //Combines multiple formats
    format.colorize(),
    format.timestamp(),
    format.printf(({ timestamp, level, message, ...data }) => `{${timestamp}: ${level}: ${message || "No message"}${Object.keys(data).length ? `${JSON.stringify(data)}`:''}}`)
  ),
  transports: [                //Specifies where the logs should be sent.
    new transports.Console(),
    new DailyRotateFile({
        filename: "logs/%DATE%-app.log", // The file name pattern
        datePattern: "YYYY-MM-DD", // The date format
        maxSize: "20m", // The maximum size of the log file
        maxFiles: "14d", // The maximum number of log files to keep
    })
  ]
});

export default logger;