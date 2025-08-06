import React, { useEffect } from 'react';
import * as sdk from "@d-id/client-sdk"

const App = () => {
  useEffect(() => {

    const agentId = 'agt_RaQ4xwlh';
    const auth = { type: 'key', clientKey: 'Z29vZ2xlLW9hdXRoMnwxMDY1MzY1MzQ4MDQzNjQ0MzYwODQ6U1c3bERHNGs3bmRJSTBCSlpLODNP' }; // Reemplaza con tu `data-client-key`
      
    const callbacks = {
      onSrcObjectReady(value) {
        document.getElementById('videoElement').srcObject = value
        srcObject = value
        return srcObject;
      },
      onVideoStateChange(state) {
        console.log("onVideoStateChange(): ", state)
      },
      onConnectionStateChange: function (state) {
        console.log('Estado de la conexión:', state);
      }
    };


    const streamOptions = { compatibilityMode: 'auto', streamWarmup: true };
    
 

    (async () => {
      try {

        const agentManager = await sdk.createAgentManager(agentId, { auth, callbacks, streamOptions });
        await agentManager.connect();
        

      } catch (error) {
        console.error('Error al inicializar el agente:', error);
      }
    })();
  }, []);

  return (
    <div>
      <h1>Agente Virtual D-ID</h1>
      <video id="videoElement" width="400" controls autoPlay></video>
    </div>
  );
};


export default App
