// Collapse Combat — editable gameplay settings.
// Color weights are relative: 25 each = 25% each. Nonnegative; at least one positive.
const GAME_SETTINGS = {
    // misc
    version: "0.3.7",
    colorWeights: { red: 35, blue: 15, yellow: 15, green: 35 },
    
    // Max values
    playerMaxHealth: 100,
    enemyMaxHealth: 220,
    maxShield: 50,
    maxEnergy: 30,
    
    // Damage values
    redDamage: 2,
    bombDamage: 35,
    specialDamage: 45,
    
    // Points per block
    blueShield: 2,
    yellowEnergy: 2,
    
    // Enemy values
    enemyAttackSeconds: 10,
    enemyDamage: 25,
    
    //Special items values
    potionHeal: 25,
    bombGroupSize: 6,
    heartGroupSize: 6
    
};
