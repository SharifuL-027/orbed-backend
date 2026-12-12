const mongoose = require('mongoose');

// 1. Ekhane apnar PURONO (Old) MongoDB URI din
const OLD_MONGO_URI = 'mongodb://hridoygenesys_db_user:b47YvPvyhsn1TjXT@ac-hpclodg-shard-00-00.uqrmtn7.mongodb.net:27017,ac-hpclodg-shard-00-01.uqrmtn7.mongodb.net:27017,ac-hpclodg-shard-00-02.uqrmtn7.mongodb.net:27017/?ssl=true&replicaSet=atlas-7kuqp4-shard-0&authSource=admin';

// 2. Ekhane apnar NOTUN (New) MongoDB URI din
const NEW_MONGO_URI = 'mongodb://orbedenergy_db_user:I0NoCtgUUz11D0aT@ac-xmlxp6h-shard-00-00.grdbylo.mongodb.net:27017,ac-xmlxp6h-shard-00-01.grdbylo.mongodb.net:27017,ac-xmlxp6h-shard-00-02.grdbylo.mongodb.net:27017/?ssl=true&replicaSet=atlas-11kys1-shard-0&authSource=admin';

async function migrateDatabase() {
  let oldConn;
  let newConn;

  try {
    console.log('Connecting to OLD database...');
    oldConn = await mongoose.createConnection(OLD_MONGO_URI).asPromise();
    console.log('Connected to OLD database!');

    console.log('Connecting to NEW database...');
    newConn = await mongoose.createConnection(NEW_MONGO_URI).asPromise();
    console.log('Connected to NEW database!\n');

    // Old DB-r shob collection list ber kora
    const collections = await oldConn.db.listCollections().toArray();

    if (collections.length === 0) {
      console.log('No collections found in OLD database.');
      return;
    }

    for (const colInfo of collections) {
      const colName = colInfo.name;

      // System collections skip kora
      if (colName.startsWith('system.')) continue;

      const oldCollection = oldConn.db.collection(colName);
      const newCollection = newConn.db.collection(colName);

      const docs = await oldCollection.find({}).toArray();

      if (docs.length === 0) {
        console.log(`- [${colName}]: 0 documents (Skipped)`);
        continue;
      }

      // bulkWrite + upsert use kora hoyeche jate script 2 bar run korleo duplicate error na ashe
      const bulkOps = docs.map((doc) => ({
        replaceOne: {
          filter: { _id: doc._id },
          replacement: doc,
          upsert: true,
        },
      }));

      const result = await newCollection.bulkWrite(bulkOps);
      console.log(
        `✓ [${colName}]: Migrated ${docs.length} docs (Inserted: ${result.upsertedCount}, Updated: ${result.modifiedCount})`
      );
    }

    console.log('\nAll collections migrated successfully!');
  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    if (oldConn) await oldConn.close();
    if (newConn) await newConn.close();
    process.exit(0);
  }
}

migrateDatabase();