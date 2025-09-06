
import React, { useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function VideoList({ navigation }) {
  const [videos] = useState([
    // same 10 sample videos as before
    {
      videoId: "dQw4w9WgXcQ",
      title: "Rick Astley - Never Gonna Give You Up",
      channelTitle: "Rick Astley",
      thumbnails: { medium: { url: "https://i.ytimg.com/vi/dQw4w9WgXcQ/mqdefault.jpg" } }
    },
        {
      videoId: "3JZ_D3ELwOQ",
      title: "Ed Sheeran - Shape of You",
      channelTitle: "Ed Sheeran",
      thumbnails: { medium: { url: "https://i.ytimg.com/vi/3JZ_D3ELwOQ/mqdefault.jpg" } }
    },
    {
      videoId: "L_jWHffIx5E",
      title: "Nirvana - Smells Like Teen Spirit",
      channelTitle: "Nirvana",
      thumbnails: { medium: { url: "https://i.ytimg.com/vi/L_jWHffIx5E/mqdefault.jpg" } }
    },
    {
      videoId: "Zi_XLOBDo_Y",
      title: "Michael Jackson - Billie Jean",
      channelTitle: "Michael Jackson",
      thumbnails: { medium: { url: "https://i.ytimg.com/vi/Zi_XLOBDo_Y/mqdefault.jpg" } }
    },
    {
      videoId: "fRh_vgS2dFE",
      title: "Justin Bieber - Sorry",
      channelTitle: "Justin Bieber",
      thumbnails: { medium: { url: "https://i.ytimg.com/vi/fRh_vgS2dFE/mqdefault.jpg" } }
    },
    {
      videoId: "eVTXPUF4Oz4",
      title: "Linkin Park - Numb",
      channelTitle: "Linkin Park",
      thumbnails: { medium: { url: "https://i.ytimg.com/vi/eVTXPUF4Oz4/mqdefault.jpg" } }
    },
    {
      videoId: "ktvTqknDobU",
      title: "Imagine Dragons - Radioactive",
      channelTitle: "Imagine Dragons",
      thumbnails: { medium: { url: "https://i.ytimg.com/vi/ktvTqknDobU/mqdefault.jpg" } }
    },
    {
      videoId: "YQHsXMglC9A",
      title: "Adele - Hello",
      channelTitle: "Adele",
      thumbnails: { medium: { url: "https://i.ytimg.com/vi/YQHsXMglC9A/mqdefault.jpg" } }
    },
    {
      videoId: "hT_nvWreIhg",
      title: "OneRepublic - Counting Stars",
      channelTitle: "OneRepublic",
      thumbnails: { medium: { url: "https://i.ytimg.com/vi/hT_nvWreIhg/mqdefault.jpg" } }
    },
    {
      videoId: "RgKAFK5djSk",
      title: "Wiz Khalifa - See You Again",
      channelTitle: "Wiz Khalifa",
      thumbnails: { medium: { url: "https://i.ytimg.com/vi/RgKAFK5djSk/mqdefault.jpg" } }
    },
  ]);

  return (
    <View style={styles.container}>
      <FlatList
        data={videos}
        keyExtractor={(item) => item.videoId}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.videoItem}
            onPress={() => navigation.navigate('Player', { videoId: item.videoId, title: item.title })}
          >
            <Image
              source={{ uri: item.thumbnails.medium.url }}
              style={styles.thumbnail}
            />
            <View style={styles.info}>
              <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
              <Text style={styles.channel}>{item.channelTitle}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  videoItem: { flexDirection: 'row', marginVertical: 8, marginHorizontal: 12 },
  thumbnail: { width: 160, height: 90, borderRadius: 8 },
  info: { flex: 1, marginLeft: 12, justifyContent: 'center' },
  title: { fontWeight: 'bold', fontSize: 16 },
  channel: { color: '#555', marginTop: 4 }
});
