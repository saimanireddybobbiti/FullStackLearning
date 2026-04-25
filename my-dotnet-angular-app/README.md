# My .NET and Angular Application

This project is a full-stack application built using .NET Web API for the backend and Angular for the frontend. 

## Project Structure

```
my-dotnet-angular-app
├── backend                # Backend .NET Web API
│   ├── MyApp.sln         # Solution file
│   └── src
│       ├── MyApp.Api     # API project
│       └── MyApp.Core    # Core library
├── frontend               # Frontend Angular application
├── docker-compose.yml     # Docker Compose configuration
├── docker                 # Dockerfiles for backend and frontend
└── .gitignore             # Git ignore file
```

## Getting Started

### Prerequisites

- .NET SDK (version)
- Node.js (version)
- Angular CLI (version)

### Backend Setup

1. Navigate to the `backend` directory.
2. Restore the dependencies:
   ```
   dotnet restore
   ```
3. Run the application:
   ```
   dotnet run --project src/MyApp.Api/MyApp.Api.csproj
   ```

### Frontend Setup

1. Navigate to the `frontend` directory.
2. Install the dependencies:
   ```
   npm install
   ```
3. Run the application:
   ```
   ng serve
   ```

### Docker Setup

To run the application using Docker, use the following command in the root directory:

```
docker-compose up --build
```

## API Endpoints

- `GET /weatherforecast` - Retrieves weather forecast data.

## Contributing

Feel free to submit issues or pull requests for any improvements or bug fixes.

## License

This project is licensed under the MIT License.