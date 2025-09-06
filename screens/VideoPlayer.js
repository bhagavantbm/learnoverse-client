import React, { useState } from 'react';
import { View, Text, Button, Platform } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';
import ReactYouTube from 'react-youtube';

export default function VideoPlayer({ route }) {
  const { videoId, title } = route.params;
  const [playing, setPlaying] = useState(false);

  if (Platform.OS === 'web') {
    return (
      <View style={{ flex:2, alignItems:'center', justifyContent:'center', padding: 10 }}>
        <ReactYouTube
          videoId={videoId}
          opts={{ width: '200%', height: '420', playerVars: { autoplay: playing ? 1 : 1 } }}
        />
        <Text style={{ fontWeight: 'bold', fontSize: 18, marginVertical: 10 }}>{title}</Text>
        <Button title={playing ? 'Pause' : 'Play'} onPress={() => setPlaying(!playing)} />
      </View>
    );
  }

  // Mobile fallback
  return (
    <View style={{ flex:1, alignItems:'center', justifyContent:'center', padding: 10 }}>
      <YoutubePlayer
        height={300}
        play={playing}
        videoId={videoId}
        onChangeState={event => { if(event==='ended') setPlaying(false); }}
      />
      <Text style={{ fontWeight: 'bold', fontSize: 18, marginVertical: 10 }}>{title}</Text>
      <Button title={playing ? 'Pause' : 'Play'} onPress={() => setPlaying(!playing)} />
    </View>
  );
}
