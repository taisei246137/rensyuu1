import { Button, Text, View } from 'react-native';

export default function IndexScreen(){
  return(
  <>
    <View style={{ flex: 5, justifyContent: 'center', alignItems: 'center'}}>
      <Text>ホーム画面
      </Text>
    </View>
    <Button title="押してね" onPress={() => alert('押された')} />
 </>
  )
}
