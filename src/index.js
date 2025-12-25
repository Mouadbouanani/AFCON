// Complete Stadium Information API - Cloudflare Workere

const STADIUM_DATA = {
  "prince-moulay-abdellah": {
    stadiumName: "Prince Moulay Abdellah Sports Complex",
    city: "Rabat",
    location: {
      areaDescription: "Approximately 7 km from central Rabat and 18 km from Rabat-Salé Airport, near Madinat Al Irfane with tram access via Madinat Al Irfane station.",
      distanceFromCityCenterKm: 7,
      distanceFromAirportKm: 18
    },
    security: {
      requiresFanId: true,
      ticketType: "digital-only",
      arrivalRecommendation: "Arrive at least 2 hours before kick-off",
      bannedItems: [
        "Weapons and sharp objects",
        "Fireworks, flares, smoke bombs",
        "Alcohol and illegal substances",
        "Glass and all types of bottles/cans/cups from outside",
        "Large bags and suitcases",
        "Offensive or political banners/flags"
      ],
      screening: "Security screening at all entry points; bags may be searched"
    },
    emergencyContacts: {
      country: "Morocco",
      city: "Rabat",
      emergencyNumbers: {
        general: "112",
        police: "19",
        medicalAndFire: "15"
      },
      hasDedicatedHotline: false,
      notes: "112 works from mobile phones nationwide; use 19 for police and 15 for medical/fire where available."
    }
  },
  "grand-tangier": {
    stadiumName: "Grand Stadium of Tangier",
    city: "Tangier",
    location: {
      areaDescription: "Located on Route de Rabat, about 13 km from Tangier Ibn Battouta International Airport, accessible by taxi and bus from the city centre.",
      distanceFromCityCenterKm: null,
      distanceFromAirportKm: 13
    },
    security: {
      requiresFanId: true,
      ticketType: "digital-only",
      arrivalRecommendation: "Arrive at least 2 hours before kick-off",
      bannedItems: [
        "Weapons and sharp objects",
        "Fireworks, flares, smoke bombs",
        "Alcohol and illegal substances",
        "Glass and all types of bottles/cans/cups from outside",
        "Large bags and suitcases",
        "Offensive or political banners/flags"
      ],
      screening: "Security screening at all entry points; bags may be searched"
    },
    emergencyContacts: {
      country: "Morocco",
      city: "Tangier",
      emergencyNumbers: {
        general: "112",
        police: "19",
        medicalAndFire: "15"
      },
      hasDedicatedHotline: false,
      notes: "112 works from mobile phones nationwide; use 19 for police and 15 for medical/fire where available."
    }
  },
  "mohammed-v": {
    stadiumName: "Mohammed V Complex",
    city: "Casablanca",
    location: {
      areaDescription: "Central position in the Maârif neighborhood, about 30 km from Mohammed V International Airport and roughly 5 km from Casa Voyageurs station.",
      distanceFromCityCenterKm: 0,
      distanceFromAirportKm: 30
    },
    security: {
      requiresFanId: true,
      ticketType: "digital-only",
      arrivalRecommendation: "Arrive at least 2 hours before kick-off",
      bannedItems: [
        "Weapons and sharp objects",
        "Fireworks, flares, smoke bombs",
        "Alcohol and illegal substances",
        "Glass and all types of bottles/cans/cups from outside",
        "Large bags and suitcases",
        "Offensive or political banners/flags"
      ],
      screening: "Security screening at all entry points; bags may be searched"
    },
    emergencyContacts: {
      country: "Morocco",
      city: "Casablanca",
      emergencyNumbers: {
        general: "112",
        police: "19",
        medicalAndFire: "15"
      },
      hasDedicatedHotline: false,
      notes: "112 works from mobile phones nationwide; use 19 for police and 15 for medical/fire where available."
    }
  },
  "grand-marrakech": {
    stadiumName: "Grand Stadium of Marrakech",
    city: "Marrakech",
    location: {
      areaDescription: "Large modern venue on the outskirts of Marrakech; commonly reached by taxi or shuttle from the city centre (exact street address not specified).",
      distanceFromCityCenterKm: null,
      distanceFromAirportKm: null
    },
    security: {
      requiresFanId: true,
      ticketType: "digital-only",
      arrivalRecommendation: "Arrive at least 2 hours before kick-off",
      bannedItems: [
        "Weapons and sharp objects",
        "Fireworks, flares, smoke bombs",
        "Alcohol and illegal substances",
        "Glass and all types of bottles/cans/cups from outside",
        "Large bags and suitcases",
        "Offensive or political banners/flags"
      ],
      screening: "Security screening at all entry points; bags may be searched"
    },
    emergencyContacts: {
      country: "Morocco",
      city: "Marrakech",
      emergencyNumbers: {
        general: "112",
        police: "19",
        medicalAndFire: "15"
      },
      hasDedicatedHotline: false,
      notes: "112 works from mobile phones nationwide; use 19 for police and 15 for medical/fire where available."
    }
  },
  "grand-agadir": {
    stadiumName: "Grand Stadium of Agadir",
    city: "Agadir",
    location: {
      areaDescription: "Modern stadium on a 32-hectare site on the outskirts of Agadir, linking beach area and main city (exact street address not specified).",
      distanceFromCityCenterKm: null,
      distanceFromAirportKm: null
    },
    security: {
      requiresFanId: true,
      ticketType: "digital-only",
      arrivalRecommendation: "Arrive at least 2 hours before kick-off",
      bannedItems: [
        "Weapons and sharp objects",
        "Fireworks, flares, smoke bombs",
        "Alcohol and illegal substances",
        "Glass and all types of bottles/cans/cups from outside",
        "Large bags and suitcases",
        "Offensive or political banners/flags"
      ],
      screening: "Security screening at all entry points; bags may be searched"
    },
    emergencyContacts: {
      country: "Morocco",
      city: "Agadir",
      emergencyNumbers: {
        general: "112",
        police: "19",
        medicalAndFire: "15"
      },
      hasDedicatedHotline: false,
      notes: "112 works from mobile phones nationwide; use 19 for police and 15 for medical/fire where available."
    }
  },
  "grand-fez": {
    stadiumName: "Grand Stadium of Fez",
    city: "Fez",
    location: {
      areaDescription: "Large modern stadium serving the Fez metropolitan area on the outskirts of the imperial city (exact street address not specified).",
      distanceFromCityCenterKm: null,
      distanceFromAirportKm: null
    },
    security: {
      requiresFanId: true,
      ticketType: "digital-only",
      arrivalRecommendation: "Arrive at least 2 hours before kick-off",
      bannedItems: [
        "Weapons and sharp objects",
        "Fireworks, flares, smoke bombs",
        "Alcohol and illegal substances",
        "Glass and all types of bottles/cans/cups from outside",
        "Large bags and suitcases",
        "Offensive or political banners/flags"
      ],
      screening: "Security screening at all entry points; bags may be searched"
    },
    emergencyContacts: {
      country: "Morocco",
      city: "Fez",
      emergencyNumbers: {
        general: "112",
        police: "19",
        medicalAndFire: "15"
      },
      hasDedicatedHotline: false,
      notes: "112 works from mobile phones nationwide; use 19 for police and 15 for medical/fire where available."
    }
  },
  "moulay-el-hassan": {
    stadiumName: "Moulay El Hassan Stadium",
    city: "Rabat",
    location: {
      areaDescription: "Home of FUS Rabat; completely rebuilt for AFCON on the Rabat side of the metropolitan area (exact distance figures not specified).",
      distanceFromCityCenterKm: null,
      distanceFromAirportKm: null
    },
    security: {
      requiresFanId: true,
      ticketType: "digital-only",
      arrivalRecommendation: "Arrive at least 2 hours before kick-off",
      bannedItems: [
        "Weapons and sharp objects",
        "Fireworks, flares, smoke bombs",
        "Alcohol and illegal substances",
        "Glass and all types of bottles/cans/cups from outside",
        "Large bags and suitcases",
        "Offensive or political banners/flags"
      ],
      screening: "Security screening at all entry points; bags may be searched"
    },
    emergencyContacts: {
      country: "Morocco",
      city: "Rabat",
      emergencyNumbers: {
        general: "112",
        police: "19",
        medicalAndFire: "15"
      },
      hasDedicatedHotline: false,
      notes: "112 works from mobile phones nationwide; use 19 for police and 15 for medical/fire where available."
    }
  },
  "rabat-olympic": {
    stadiumName: "Rabat Olympic Stadium",
    city: "Rabat",
    location: {
      areaDescription: "New 21,000-seat venue built next to Prince Moulay Abdellah Sports Complex, forming part of the main Rabat sports hub.",
      distanceFromCityCenterKm: 7,
      distanceFromAirportKm: 18
    },
    security: {
      requiresFanId: true,
      ticketType: "digital-only",
      arrivalRecommendation: "Arrive at least 2 hours before kick-off",
      bannedItems: [
        "Weapons and sharp objects",
        "Fireworks, flares, smoke bombs",
        "Alcohol and illegal substances",
        "Glass and all types of bottles/cans/cups from outside",
        "Large bags and suitcases",
        "Offensive or political banners/flags"
      ],
      screening: "Security screening at all entry points; bags may be searched"
    },
    emergencyContacts: {
      country: "Morocco",
      city: "Rabat",
      emergencyNumbers: {
        general: "112",
        police: "19",
        medicalAndFire: "15"
      },
      hasDedicatedHotline: false,
      notes: "112 works from mobile phones nationwide; use 19 for police and 15 for medical/fire where available."
    }
  },
  "al-medina": {
    stadiumName: "Al-Medina Stadium",
    city: "Rabat",
    location: {
      areaDescription: "Situated in Rabat's Agdal district with a distinctive light canopy; part of the capital's southern urban area.",
      distanceFromCityCenterKm: null,
      distanceFromAirportKm: null
    },
    security: {
      requiresFanId: true,
      ticketType: "digital-only",
      arrivalRecommendation: "Arrive at least 2 hours before kick-off",
      bannedItems: [
        "Weapons and sharp objects",
        "Fireworks, flares, smoke bombs",
        "Alcohol and illegal substances",
        "Glass and all types of bottles/cans/cups from outside",
        "Large bags and suitcases",
        "Offensive or political banners/flags"
      ],
      screening: "Security screening at all entry points; bags may be searched"
    },
    emergencyContacts: {
      country: "Morocco",
      city: "Rabat",
      emergencyNumbers: {
        general: "112",
        police: "19",
        medicalAndFire: "15"
      },
      hasDedicatedHotline: false,
      notes: "112 works from mobile phones nationwide; use 19 for police and 15 for medical/fire where available."
    }
  }
};

// CORS headers
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json"
};

// Helper function to create JSON response
function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: corsHeaders
  });
}

// Main request handler
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // Handle CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    // Route: Get all stadiums list
    if (url.pathname === "/api/stadiums" && request.method === "GET") {
      const stadiumsList = Object.keys(STADIUM_DATA).map(id => ({
        id,
        name: STADIUM_DATA[id].stadiumName,
        city: STADIUM_DATA[id].city
      }));
      return jsonResponse({
        success: true,
        count: stadiumsList.length,
        stadiums: stadiumsList
      });
    }

    // Route: Get specific stadium info
    if (url.pathname === "/api/stadium" && request.method === "GET") {
      const stadiumId = url.searchParams.get("id");
      
      if (!stadiumId) {
        return jsonResponse({
          success: false,
          error: "Stadium ID is required. Use ?id=stadium-id"
        }, 400);
      }

      const stadium = STADIUM_DATA[stadiumId];
      
      if (!stadium) {
        return jsonResponse({
          success: false,
          error: "Stadium not found",
          availableIds: Object.keys(STADIUM_DATA)
        }, 404);
      }

      return jsonResponse({
        success: true,
        stadium
      });
    }

    // Route: Get stadium location info
    if (url.pathname === "/api/stadium/location" && request.method === "GET") {
      const stadiumId = url.searchParams.get("id");
      
      if (!stadiumId || !STADIUM_DATA[stadiumId]) {
        return jsonResponse({
          success: false,
          error: "Invalid stadium ID"
        }, 400);
      }

      return jsonResponse({
        success: true,
        stadiumName: STADIUM_DATA[stadiumId].stadiumName,
        city: STADIUM_DATA[stadiumId].city,
        location: STADIUM_DATA[stadiumId].location
      });
    }

    // Route: Get stadium security info
    if (url.pathname === "/api/stadium/security" && request.method === "GET") {
      const stadiumId = url.searchParams.get("id");
      
      if (!stadiumId || !STADIUM_DATA[stadiumId]) {
        return jsonResponse({
          success: false,
          error: "Invalid stadium ID"
        }, 400);
      }

      return jsonResponse({
        success: true,
        stadiumName: STADIUM_DATA[stadiumId].stadiumName,
        security: STADIUM_DATA[stadiumId].security
      });
    }

    // Route: Get emergency contacts
    if (url.pathname === "/api/stadium/emergency" && request.method === "GET") {
      const stadiumId = url.searchParams.get("id");
      
      if (!stadiumId || !STADIUM_DATA[stadiumId]) {
        return jsonResponse({
          success: false,
          error: "Invalid stadium ID"
        }, 400);
      }

      return jsonResponse({
        success: true,
        stadiumName: STADIUM_DATA[stadiumId].stadiumName,
        city: STADIUM_DATA[stadiumId].city,
        emergencyContacts: STADIUM_DATA[stadiumId].emergencyContacts
      });
    }

    // Route: Get stadiums by city
    if (url.pathname === "/api/stadiums/city" && request.method === "GET") {
      const city = url.searchParams.get("city");
      
      if (!city) {
        return jsonResponse({
          success: false,
          error: "City parameter is required. Use ?city=CityName"
        }, 400);
      }

      const cityStadiums = Object.entries(STADIUM_DATA)
        .filter(([_, data]) => data.city.toLowerCase() === city.toLowerCase())
        .map(([id, data]) => ({
          id,
          stadiumName: data.stadiumName,
          city: data.city,
          location: data.location
        }));

      if (cityStadiums.length === 0) {
        return jsonResponse({
          success: false,
          error: `No stadiums found in ${city}`,
          availableCities: [...new Set(Object.values(STADIUM_DATA).map(s => s.city))]
        }, 404);
      }

      return jsonResponse({
        success: true,
        city,
        count: cityStadiums.length,
        stadiums: cityStadiums
      });
    }

    // Route: API documentation
    if (url.pathname === "/" || url.pathname === "/api") {
      return jsonResponse({
        service: "AFCON Stadium Information API",
        version: "1.0.0",
        endpoints: {
          "GET /api/stadiums": "List all stadiums",
          "GET /api/stadium?id={id}": "Get complete stadium information",
          "GET /api/stadium/location?id={id}": "Get stadium location details",
          "GET /api/stadium/security?id={id}": "Get stadium security information",
          "GET /api/stadium/emergency?id={id}": "Get emergency contacts",
          "GET /api/stadiums/city?city={name}": "Get stadiums by city"
        },
        availableStadiumIds: Object.keys(STADIUM_DATA),
        availableCities: [...new Set(Object.values(STADIUM_DATA).map(s => s.city))]
      });
    }

    // 404 - Not found
    return jsonResponse({
      success: false,
      error: "Endpoint not found",
      message: "Visit /api for documentation"
    }, 404);
  }
};