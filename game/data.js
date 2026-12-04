window.gameData = {
  "scenes": {
    "lan-ngu": {
      "title": "Phòng ngủ",
      "area": "Trọ Lan",
      "file": "lan-ngu.png",
      "zones": [
        {
          "box": [
            0,
            8.178,
            8.6,
            84.978
          ],
          "kind": "go",
          "target": "lan-cua",
          "label": "Cửa phòng trọ"
        },
        {
          "box": [
            31.6,
            14.222,
            8.4,
            18.133
          ],
          "kind": "item",
          "target": "ev03",
          "label": "Ảnh chụp chung"
        },
        {
          "box": [
            75.8,
            48.711,
            8.6,
            18.133
          ],
          "kind": "go",
          "target": "lan-ban",
          "label": "Bàn viết"
        },
        {
          "box": [
            35.2,
            68.622,
            21.6,
            24.533
          ],
          "kind": "quiz",
          "target": "q2",
          "label": "Hộp thư"
        }
      ],
      "size": [
        1920,
        1080
      ]
    },
    "lan-ban": {
      "title": "Bàn viết",
      "area": "Trọ Lan",
      "file": "lan-ban.png",
      "zones": [
        {
          "box": [
            28.4,
            31.289,
            8.6,
            17.778
          ],
          "kind": "quiz",
          "target": "q1",
          "label": "Tập thư khóa"
        },
        {
          "box": [
            50,
            41.6,
            8.6,
            18.489
          ],
          "kind": "item",
          "target": "ev04",
          "label": "Giấy mật khẩu"
        }
      ],
      "size": [
        1920,
        1080
      ]
    },
    "lan-cua": {
      "title": "Cửa phòng trọ",
      "area": "Trọ Lan",
      "file": "lan-cua.png",
      "zones": [
        {
          "box": [
            34.4,
            34.489,
            8.6,
            18.489
          ],
          "kind": "go",
          "target": "lan-ve-sinh",
          "label": "Nhà vệ sinh"
        },
        {
          "box": [
            64.6,
            38.4,
            8.6,
            18.133
          ],
          "kind": "go",
          "target": "lan-ngu",
          "label": "Phòng ngủ"
        },
        {
          "box": [
            11,
            38.044,
            12,
            21.333
          ],
          "kind": "item",
          "target": "ev01",
          "label": "Giấy tạm trú"
        }
      ],
      "size": [
        1920,
        1080
      ]
    },
    "lan-ve-sinh": {
      "title": "Nhà vệ sinh",
      "area": "Trọ Lan",
      "file": "lan-ve-sinh.png",
      "zones": [
        {
          "box": [
            2.4,
            14.933,
            8.6,
            18.133
          ],
          "kind": "item",
          "target": "ev19",
          "label": "Bùa 1"
        },
        {
          "box": [
            24,
            45.511,
            8.6,
            18.489
          ],
          "kind": "item",
          "target": "ev02",
          "label": "Vỉ thuốc"
        },
        {
          "box": [
            91.4,
            0,
            8.6,
            99.911
          ],
          "kind": "go",
          "target": "lan-cua",
          "label": "Cửa phòng trọ"
        }
      ],
      "size": [
        1920,
        1080
      ]
    },
    "cau-thang": {
      "title": "Cầu thang",
      "area": "Nhà 1305",
      "file": "cau-thang.png",
      "zones": [
        {
          "box": [
            0.833,
            29.375,
            8.956,
            15.938
          ],
          "kind": "item",
          "target": "ev06",
          "label": "Cáo phó"
        },
        {
          "box": [
            19.786,
            44.063,
            8.748,
            16.25
          ],
          "kind": "end",
          "target": "ct3",
          "label": "Lối xuống chân cầu thang"
        },
        {
          "box": [
            44.571,
            38.438,
            8.956,
            16.25
          ],
          "kind": "go",
          "target": "hanh-lang",
          "label": "Hành lang tầng 13"
        },
        {
          "box": [
            90.809,
            34.063,
            8.956,
            15.938
          ],
          "kind": "item",
          "target": "ev20",
          "label": "Bùa 2"
        }
      ],
      "size": [
        1868,
        1245
      ]
    },
    "hanh-lang": {
      "title": "Hành lang tầng 13",
      "area": "Nhà 1305",
      "file": "hanh-lang.png",
      "zones": [
        {
          "box": [
            2.916,
            37.5,
            8.748,
            16.25
          ],
          "kind": "item",
          "target": "ev07",
          "label": "Quảng cáo"
        },
        {
          "box": [
            47.904,
            44.375,
            8.748,
            15.938
          ],
          "kind": "go",
          "target": "cua-dong",
          "label": "Cửa nhà 1305"
        },
        {
          "box": [
            90.809,
            6.875,
            8.956,
            84.375
          ],
          "kind": "go",
          "target": "cau-thang",
          "label": "Cầu thang"
        }
      ],
      "size": [
        1868,
        1245
      ]
    },
    "cua-dong": {
      "title": "Cửa nhà 1305",
      "area": "Nhà 1305",
      "file": "cua-dong.png",
      "zones": [
        {
          "box": [
            0,
            8.438,
            8.895,
            85.625
          ],
          "kind": "go",
          "target": "hanh-lang",
          "label": "Hành lang tầng 13"
        },
        {
          "box": [
            34.547,
            44.375,
            8.895,
            15.937
          ],
          "kind": "quiz",
          "target": "q3",
          "label": "Ổ khóa cửa 1305"
        },
        {
          "box": [
            68.473,
            41.875,
            8.688,
            15.937
          ],
          "kind": "story",
          "target": "ct2",
          "label": "Cánh cửa bên cạnh"
        },
        {
          "box": [
            91.022,
            20.625,
            8.895,
            16.25
          ],
          "kind": "item",
          "target": "ev08",
          "label": "Danh sách mua đồ"
        }
      ],
      "size": [
        1836,
        1224
      ]
    },
    "cua-mo": {
      "title": "Cửa nhà 1305",
      "area": "Nhà 1305",
      "file": "cua-mo.png",
      "zones": [
        {
          "box": [
            0,
            13.75,
            11.042,
            71.875
          ],
          "kind": "go",
          "target": "hanh-lang",
          "label": "Hành lang tầng 13"
        },
        {
          "box": [
            25.833,
            19.062,
            24.792,
            76.875
          ],
          "kind": "go",
          "target": "phong-khach",
          "label": "Vào phòng khách"
        },
        {
          "box": [
            66.875,
            41.875,
            8.958,
            15.937
          ],
          "kind": "story",
          "target": "ct2",
          "label": "Cánh cửa bên cạnh"
        },
        {
          "box": [
            89.583,
            20.625,
            8.958,
            16.25
          ],
          "kind": "item",
          "target": "ev08",
          "label": "Danh sách mua đồ"
        }
      ],
      "size": [
        1881,
        1254
      ]
    },
    "phong-khach": {
      "title": "Phòng khách",
      "area": "Nhà 1305",
      "file": "phong-khach.png",
      "zones": [
        {
          "box": [
            0,
            13.867,
            8.6,
            73.956
          ],
          "kind": "go",
          "target": "bep",
          "label": "Nhà bếp"
        },
        {
          "box": [
            17.2,
            46.933,
            8.6,
            18.489
          ],
          "kind": "item",
          "target": "ev09",
          "label": "Ảnh bàn thờ"
        },
        {
          "box": [
            30.8,
            3.2,
            8.6,
            18.489
          ],
          "kind": "quiz",
          "target": "q4",
          "label": "Bàn thờ"
        },
        {
          "box": [
            59.4,
            6.756,
            8.6,
            45.511
          ],
          "kind": "go",
          "target": "phong-ngu-1",
          "label": "Phòng ngủ Khánh"
        },
        {
          "box": [
            91.4,
            15.644,
            8.6,
            73.956
          ],
          "kind": "go",
          "target": "phong-ngu-2",
          "label": "Phòng ngủ thứ hai"
        }
      ],
      "size": [
        1920,
        1080
      ]
    },
    "phong-ngu-1": {
      "title": "Phòng ngủ Khánh",
      "area": "Nhà 1305",
      "file": "PHONG-NGU-1.png",
      "zones": [
        {
          "box": [
            30.2,
            51.911,
            8.8,
            18.489
          ],
          "kind": "quiz",
          "target": "q5",
          "label": "Tập thư khóa"
        },
        {
          "box": [
            49.2,
            51.911,
            8.8,
            18.489
          ],
          "kind": "item",
          "target": "ev11",
          "label": "Danh sách công việc"
        },
        {
          "box": [
            86.6,
            12.8,
            12.4,
            74.667
          ],
          "kind": "go",
          "target": "phong-khach",
          "label": "Phòng khách"
        }
      ],
      "size": [
        1920,
        1080
      ]
    },
    "phong-ngu-2": {
      "title": "Phòng ngủ thứ hai",
      "area": "Nhà 1305",
      "file": "phong-ngu-2.png",
      "zones": [
        {
          "box": [
            9.8,
            16,
            11.2,
            18.489
          ],
          "kind": "item",
          "target": "ev21",
          "label": "Bùa 3"
        },
        {
          "box": [
            14,
            70.4,
            18.4,
            18.489
          ],
          "kind": "item",
          "target": "ev12",
          "label": "Lá thư gửi con"
        },
        {
          "box": [
            85.2,
            14.933,
            12.6,
            73.956
          ],
          "kind": "go",
          "target": "phong-khach",
          "label": "Phòng khách"
        }
      ],
      "size": [
        1920,
        1080
      ]
    },
    "bep": {
      "title": "Nhà bếp",
      "area": "Nhà 1305",
      "file": "bep.png",
      "zones": [
        {
          "box": [
            0,
            12.477,
            8.6,
            74.505
          ],
          "kind": "go",
          "target": "ve-sinh",
          "label": "Nhà vệ sinh"
        },
        {
          "box": [
            12,
            14.259,
            8.8,
            18.537
          ],
          "kind": "item",
          "target": "ev13",
          "label": "Mảnh giấy"
        },
        {
          "box": [
            75.4,
            71.296,
            14,
            18.181
          ],
          "kind": "item",
          "target": "ev14",
          "label": "Mảnh giấy"
        },
        {
          "box": [
            91.4,
            14.972,
            8.6,
            74.505
          ],
          "kind": "go",
          "target": "phong-khach",
          "label": "Phòng khách"
        }
      ],
      "size": [
        1920,
        1080
      ]
    },
    "ve-sinh": {
      "title": "Nhà vệ sinh",
      "area": "Nhà 1305",
      "file": "ve-sinh.png",
      "zones": [
        {
          "box": [
            0,
            14.933,
            8.6,
            73.956
          ],
          "kind": "go",
          "target": "bep",
          "label": "Nhà bếp"
        },
        {
          "box": [
            26.2,
            39.111,
            8.8,
            8.178
          ],
          "kind": "item",
          "target": "ev15",
          "label": "Vỉ thuốc"
        }
      ],
      "size": [
        1920,
        1080
      ]
    },
    "hang-ma": {
      "title": "Tiệm hàng mã",
      "area": "Tiệm hàng mã",
      "file": "hang-ma.png",
      "zones": [
        {
          "box": [
            7.8,
            53.333,
            11.2,
            18.489
          ],
          "kind": "item",
          "target": "ev17",
          "label": "Danh sách"
        },
        {
          "box": [
            49.6,
            38.044,
            11,
            20.267
          ],
          "kind": "item",
          "target": "ev16",
          "label": "Lịch làm lễ"
        },
        {
          "box": [
            74.4,
            78.222,
            11.4,
            18.133
          ],
          "kind": "quiz",
          "target": "q6",
          "label": "Tủ đồ"
        },
        {
          "box": [
            89.6,
            3.911,
            8.6,
            18.844
          ],
          "kind": "item",
          "target": "ev22",
          "label": "Bùa 4"
        }
      ],
      "size": [
        1920,
        1080
      ]
    },
    "nghia-dia": {
      "title": "Nghĩa địa Đồng Lau",
      "area": "Nghĩa địa Đồng Lau",
      "file": null,
      "zones": []
    }
  },
  "items": {
    "ev01": {
      "title": "Giấy tạm trú",
      "files": [
        "ev01.png"
      ]
    },
    "ev02": {
      "title": "Vỉ thuốc",
      "files": [
        "ev02.png"
      ]
    },
    "ev03": {
      "title": "Ảnh chụp chung",
      "files": [
        "ev03-a.png",
        "ev03-b.png"
      ]
    },
    "ev04": {
      "title": "Giấy mật khẩu",
      "files": [
        "ev04.png"
      ]
    },
    "ev05": {
      "title": "Tập thư 1",
      "files": [
        "ev05-a.png",
        "ev05-b.png",
        "ev05-c.png"
      ]
    },
    "ev06": {
      "title": "Cáo phó",
      "files": [
        "ev06.png"
      ]
    },
    "ev07": {
      "title": "Quảng cáo",
      "files": [
        "ev07.png"
      ]
    },
    "ev08": {
      "title": "Danh sách mua đồ",
      "files": [
        "ev08.png"
      ]
    },
    "ev09": {
      "title": "Ảnh bàn thờ",
      "files": [
        "ev09.png"
      ]
    },
    "ev10": {
      "title": "Tập thư 2",
      "files": [
        "ev10-a.png",
        "ev10-b.png",
        "ev10-c.png"
      ]
    },
    "ev11": {
      "title": "Danh sách công việc",
      "files": [
        "ev11.png"
      ]
    },
    "ev12": {
      "title": "Lá thư gửi con",
      "files": [
        "ev12.png"
      ]
    },
    "ev13": {
      "title": "Mảnh giấy",
      "files": [
        "ev13.png"
      ]
    },
    "ev14": {
      "title": "Mảnh giấy",
      "files": [
        "ev14.png"
      ]
    },
    "ev15": {
      "title": "Vỉ thuốc",
      "files": [
        "ev15.png"
      ]
    },
    "ev16": {
      "title": "Lịch làm lễ",
      "files": [
        "ev16.png"
      ]
    },
    "ev17": {
      "title": "Danh sách",
      "files": [
        "ev17.png"
      ]
    },
    "ev18": {
      "title": "Hướng dẫn làm lễ",
      "files": [
        "ev18.png"
      ]
    },
    "ev19": {
      "title": "Bùa 1",
      "files": [
        "ev19.png",
        "ev19-1.png"
      ]
    },
    "ev20": {
      "title": "Bùa 2",
      "files": [
        "ev20.png"
      ]
    },
    "ev21": {
      "title": "Bùa 3",
      "files": [
        "ev21.png"
      ]
    },
    "ev22": {
      "title": "Bùa 4",
      "files": [
        "ev22.png"
      ]
    },
    "ev23": {
      "title": "Thư tạm biệt",
      "files": [
        "ev23.png"
      ]
    }
  },
  "questions": {
    "q1": {
      "prompt": "Ngày mình bắt đầu yêu nhau",
      "kind": "number",
      "answer": "1402.0"
    },
    "q2": {
      "prompt": "Mật khẩu hộp thư",
      "kind": "number",
      "answer": "1996.0"
    },
    "q3": {
      "prompt": "Năm sinh của con",
      "kind": "number",
      "answer": "1990.0"
    },
    "q4": {
      "prompt": "Sắp xếp lại thứ tự bàn thờ từ trái qua phải",
      "kind": "order",
      "answer": "BÌNH HOA HUỆ, CAU, nến, hương, nến, xôi"
    },
    "q5": {
      "prompt": "Tên hồi bé của con",
      "kind": "text",
      "answer": "ÚT"
    },
    "q6": {
      "prompt": "Mật khẩu tủ đồ",
      "kind": "number",
      "answer": "7121.0"
    }
  },
  "stories": {
    "ct1": [
      "Một người phụ nữ tìm đến khu trọ của Lan. Bà đứng lặng ngoài cửa suốt một lúc lâu, tần ngần như chưa dám gõ, mãi cho đến khi cánh cửa hé mở và Lan lặng lẽ nghiêng người mời bà vào trong.",
      "Giữa căn phòng chật hẹp, cả hai đứng nhìn nhau hồi lâu trong im lặng. Không ai vội cất lời, chỉ có ánh mắt chạm nhau nặng trĩu qua khoảng không yên ắng.",
      "Rồi người phụ nữ ấy cuối cùng cũng mở lời. Vừa dứt tiếng, bà khuỵu gối, quỳ sụp xuống nền nhà và bật khóc nức nở.",
      "Bất ngờ thay, trên gương mặt Lan lại nở một nụ cười rất tươi, một nụ cười nhẹ nhõm, rạng rỡ chưa từng thấy trước đó. Ngay sau đó, cô khẽ gật đầu đồng ý.",
      "Cả hai cùng nhau khóc giữa căn phòng nhỏ. Một lát sau, người phụ nữ đứng dậy và rời đi. Ngày hôm sau, Lan cũng thu xếp đồ đạc, lặng lẽ dọn ra khỏi khu trọ."
    ],
    "ct2": [
      "Kể từ ngày hôm ấy, bà Hạnh không tài nào chợp mắt được vì nỗi đau nhớ con quặn thắt. Những đêm hiếm hoi kiệt sức thiếp đi, bà lại rơi vào cùng một cơn ác mộng—thấy một bóng dáng quen thuộc lảng vảng mãi ngoài hiên tối, rồi đột ngột đứng sững trước cánh cửa.",
      "*Cộc... cộc... cộc.*",
      "Tiếng gõ cửa vang lên đều đặn, khô khốc và lạnh buốt, chẳng hề giống tiếng người gõ xin vào nhà mà như đang dò xét từng nhịp thở của bà trong bóng đêm. Càng cố bịt tai, tiếng *cộc... cộc* ấy càng vang rõ ngay sau gáy, kèm theo cảm giác có thứ gì đó đang áp sát mặt vào khe cửa, thầm thì gọi tên bà bằng giọng khàn đặc, ướt lạnh. Bà choàng tỉnh giữa màn đêm mồ hôi vã như tắm, nhưng ngoài hiên chỉ có gió thổi rít qua kẽ lá—và dư âm tiếng gõ dường như vẫn còn đọng lại trên mặt gỗ.",
      "Quá hoảng loạn và lo sợ cho con, bà tìm đến thầy Vinh, một người chuyên làm lễ trong làng. Hết nghi lễ này đến nghi lễ khác nối tiếp nhau triền miên, thế nhưng hễ nhắm mắt lại, cơn ác mộng về bóng hình đứng ngoài kia cùng tiếng gõ cửa lạnh lẽo vẫn bám riết không buông.",
      "Cuối cùng, chẳng còn lối thoát nào khác, bà chỉ đành bấu víu vào buổi lễ sau cùng mà thầy Vinh đã khuyên."
    ],
    "ct3": [
      "Người ta vẫn hay hình dung một lễ cưới bình thường phải có rạp che, tiếng nhạc rộn ràng, họ hàng đi lại chúc tụng và bàn tiệc đầy ắp tiếng cười nói. Một đám cưới trọn vẹn là khi cả hai người đều đứng cạnh nhau, tay trong tay nhận lời chúc phúc của mọi người.",
      "Nhưng ở lễ cưới này thì khác lắm. Không linh đình, không phô trương, chẳng có quan khách hay tiếng cười chúc tụng. Chỉ có một cô dâu trong bộ váy cưới màu đỏ đứng cạnh một tấm ảnh thờ u buồn. Suốt buổi lễ, cô dâu luôn cười rất tươi, một nụ cười rạng rỡ đến rợn người, thứ nụ cười mà không một ai có mặt hôm ấy dám nở.",
      "Kết thúc buổi lễ, cô bước vào phòng ngủ của chồng. Theo đúng chỉ dẫn của nghi lễ, cánh cửa được đóng kín, khóa chặt từ bên ngoài, rồi niêm phong bằng bốn lá bùa. Đêm hôm ấy, sau cánh cửa dán bùa kín mít, là đêm đầu tiên cô chính thức trở thành vợ của người cô yêu.\nTrong căn phòng bít bùng không một kẽ hở, chậu than hồng được nhóm lên để sưởi ấm cho đêm tân hôn lạnh lẽo. Hơi ấm lan ra, mang theo làn khói mỏng lặng lẽ lấp đầy từng góc tối, ngọt lịm và nặng trĩu. Cô nằm xuống cạnh tấm ảnh, nhắm mắt đón nhận hơi ấm cuối cùng như một giấc ngủ dài. Rồi hơi khói siết lấy lồng ngực, những tiếng ho khan vỡ vụn bật ra trong im lặng, dồn dập và nghẹn đắng. Cô vùng dậy, đôi tay gõ, đập thình thịch vào cánh cửa gỗ nặng nề — những tiếng động yếu ớt vang lên bên trong bốn lớp bùa niêm phong. Nhưng ngoài kia, chẳng một ai bước tới, chẳng một tiếng then cửa nào mở ra. Tiếng đập cửa thưa dần, lịm hẳn vào trong màn khói xám, và cô cứ thế ở lại bên anh mãi mãi, không bao giờ bước ra nữa."
    ]
  }
};
