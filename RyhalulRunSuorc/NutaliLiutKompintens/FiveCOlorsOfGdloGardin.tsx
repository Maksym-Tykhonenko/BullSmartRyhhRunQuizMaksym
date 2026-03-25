import React from 'react';
import LinearGradient from 'react-native-linear-gradient';

const FiveCOlorsOfGdloGardin = () => (
    <LinearGradient
        start={{ x: -0.19, y: 1 }}
        end={{ x: 1, y: 0 }}
        colors={['#E1C352', '#FFF9CC', '#E6CE67', '#EDE5BC', '#E2C23B',]}
        locations={[0, 0.19, 0.46, 0.66, 1]}
        style={{
            width: '100%',
            
            position: 'absolute',
            
            height: '100%',
            
        }}
    />
);

export default FiveCOlorsOfGdloGardin;
